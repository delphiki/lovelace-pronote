import BasePronoteCardEditor from "./base-editor";

class PronoteMenusCardEditor extends BasePronoteCardEditor {
    getFields() {
        return [
            this.entityField('Menus entity', 'menus'),
            this.switchField('Display header', 'display_header', true),
            this.switchField('Display menu name', 'display_menu_name', true),
            this.switchField('Display labels', 'display_labels', true),
            this.switchField('Current week only', 'current_week_only', false),
            this.numberField('Max days', 'max_days', null, 1),
            this.switchField('Auto switch to next day', 'switch_to_next_day', false),
        ];
    }
}

customElements.define("pronote-menus-card-editor", PronoteMenusCardEditor);
