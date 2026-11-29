import BasePronoteCardEditor from "./base-editor";

class PronoteAbsencesCardEditor extends BasePronoteCardEditor {
    getFields() {
        return [
            this.entityField('Absences entity', 'absences'),
            this.switchField('Display header', 'display_header'),
            this.numberField('Max absences', 'max_absences'),
            this.switchField('Hide period switch', 'hide_period_switch', false),
            this.defaultPeriodField('Default period', 'default_period', 'absences'),
        ];
    }
}

customElements.define("pronote-absences-card-editor", PronoteAbsencesCardEditor);
