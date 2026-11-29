import BasePronoteCardEditor from "./base-editor";

class PronoteDelaysCardEditor extends BasePronoteCardEditor {
    getFields() {
        return [
            this.entityField('Delays entity', 'delays'),
            this.switchField('Display header', 'display_header'),
            this.numberField('Max delays', 'max_delays'),
            this.switchField('Hide period switch', 'hide_period_switch', false),
            this.defaultPeriodField('Default period', 'default_period', 'delays'),
        ];
    }
}

customElements.define("pronote-delays-card-editor", PronoteDelaysCardEditor);
