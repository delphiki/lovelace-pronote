const LitElement = Object.getPrototypeOf(
    customElements.get("ha-panel-lovelace")
);
const html = LitElement.prototype.html;
const css = LitElement.prototype.css;

class BasePronoteCardEditor extends LitElement {
    static get properties() {
        return {
            hass: {},
            _config: {},
        };
    }

    setConfig(config) {
        this._config = config;
        this.loadEntityPicker();
    }

    // fields of the editor, in display order: [{name, label, value, selector}]
    getFields() {
        return [];
    }

    render() {
        if (!this.hass || !this._config) {
            return html``;
        }

        const fields = this.getFields().filter((field) => field);
        this._formData = {};
        this._labels = {};
        // consecutive fields of the same kind are rendered together:
        // a ha-form for the inputs, a compact grid for the switches
        const groups = [];
        for (const field of fields) {
            this._formData[field.name] = field.value;
            this._labels[field.name] = field.label;
            const isSwitch = !!field.selector.boolean;
            if (groups.length === 0 || groups[groups.length - 1].isSwitch !== isSwitch) {
                groups.push({ isSwitch: isSwitch, fields: [] });
            }
            groups[groups.length - 1].fields.push(field);
        }

        return html`${groups.map((group) => group.isSwitch
            ? this.renderSwitches(group.fields)
            : this.renderForm(group.fields))}`;
    }

    renderForm(fields) {
        const data = {};
        for (const field of fields) {
            data[field.name] = field.value;
        }
        return html`
            <ha-form
                .hass=${this.hass}
                .data=${data}
                .schema=${fields.map((field) => ({ name: field.name, selector: field.selector }))}
                .computeLabel=${(field) => this._labels[field.name]}
                @value-changed=${(ev) => this._formChanged(ev, fields.map((field) => field.name))}
            ></ha-form>
        `;
    }

    // HA's boolean selector forces 56px per row: the switches are drawn here instead
    renderSwitches(fields) {
        return html`
            <div class="switches">
                ${fields.map((field) => html`
                    <ha-switch
                        .checked=${field.value === true}
                        @change=${(ev) => this._setConfigValue(field.name, ev.target.checked)}
                    >${field.label}</ha-switch>
                `)}
            </div>
        `;
    }

    _formChanged(ev, keys) {
        ev.stopPropagation();
        const data = ev.detail.value;
        // only write the fields that changed, not the displayed defaults
        for (const key of keys) {
            if (data[key] !== this._formData[key]) {
                this._setConfigValue(key, data[key]);
            }
        }
    }

    _setConfigValue(config_key, value) {
        const _config = Object.assign({}, this._config);
        _config[config_key] = value === '' || value === undefined ? null : value;
        this._config = _config;

        this.dispatchEvent(new CustomEvent("config-changed", {
            detail: { config: _config },
            bubbles: true,
            composed: true,
        }));
    }

    entityField(label, filter) {
        const entityFilter = new RegExp("pronote_[a-z_]+_" + filter);
        return {
            name: 'entity',
            label: label,
            value: this._config.entity,
            selector: {
                entity: {
                    include_entities: Object.keys(this.hass.states).filter(
                        (entity_id) => entity_id.startsWith('sensor.') && entityFilter.test(entity_id)
                    ),
                },
            },
        };
    }

    switchField(label, config_key, default_value) {
        const value = this._config[config_key];
        return {
            name: config_key,
            label: label,
            value: typeof value === 'boolean' ? value : default_value,
            selector: { boolean: {} },
        };
    }

    numberField(label, config_key, default_value, step) {
        return {
            name: config_key,
            label: label,
            value: this._config[config_key] || default_value,
            selector: { number: { mode: 'box', step: step || 1 } },
        };
    }

    textField(label, config_key, default_value) {
        return {
            name: config_key,
            label: label,
            value: this._config[config_key] || default_value,
            selector: { text: {} },
        };
    }

    selectField(label, config_key, options, default_value) {
        return {
            name: config_key,
            label: label,
            value: this._config[config_key] || default_value,
            selector: { select: { mode: 'dropdown', options: options } },
        };
    }

    defaultPeriodField(label, config_key, period_sensor_key, default_value = 'current', allow_all_periods = true) {
        if (!this._config.entity) {
            return null;
        }
        let sensor_prefix = this._config.entity.split('_' + period_sensor_key)[0];
        let active_periods = this.hass.states[`${sensor_prefix}_active_periods`]?.attributes['periods'] ?? [];

        let options = [];
        if (allow_all_periods) {
            options.push({value: 'all', label: 'All'});
        }
        options.push({value: 'current', label: 'Current'});
        for (let period of active_periods) {
            options.push({value: period.id, label: period.name});
        }

        return this.selectField(label, config_key, options, default_value);
    }

    async loadEntityPicker() {
        if (window.customElements.get("ha-entity-picker") && window.customElements.get("ha-form")) {
            return;
        }

        const ch = await window.loadCardHelpers();
        const c = await ch.createCardElement({ type: "entities", entities: [] });
        await c.constructor.getConfigElement();
    }

    static get styles() {
        return css`
            ha-form, .switches {
                display: block;
                margin-top: 16px;
            }
            ha-form:first-child, .switches:first-child {
                margin-top: 0;
            }
            .switches {
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
                column-gap: 24px;
            }
            .switches ha-switch {
                display: flex;
                min-height: 40px;
                align-items: center;
            }
            .switches ha-switch::part(base) {
                width: 100%;
                flex-direction: row-reverse;
                justify-content: space-between;
                gap: 8px;
            }
            .switches ha-switch::part(label) {
                margin-inline-start: 0;
            }
        `;
    }
}

export default BasePronoteCardEditor;
