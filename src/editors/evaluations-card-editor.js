import BasePronoteCardEditor from "./base-editor";

class PronoteEvaluationsCardEditor extends BasePronoteCardEditor {
    getFields() {
        return [
            this.entityField('Evaluations entity', 'evaluations'),
            this.switchField('Display header', 'display_header'),
            this.switchField('Display description', 'display_description'),
            this.switchField('Display teacher', 'display_teacher'),
            this.switchField('Display date', 'display_date'),
            this.switchField('Display comment', 'display_comment'),
            this.switchField('Display coefficient', 'display_coefficient'),
            this.numberField('Max evaluations', 'max_evaluations'),
            this.switchField('Hide period switch', 'hide_period_switch', false),
            this.defaultPeriodField('Default period', 'default_period', 'evaluations'),
        ];
    }
}

customElements.define("pronote-evaluations-card-editor", PronoteEvaluationsCardEditor);
