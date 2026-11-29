import BasePronoteCardEditor from "./base-editor";

class PronoteGradesCardEditor extends BasePronoteCardEditor {
    getFields() {
        return [
            this.entityField('Grades entity', 'grades'),
            this.switchField('Display header', 'display_header'),
            this.switchField('Display date', 'display_date'),
            this.switchField('Display comment', 'display_comment'),
            this.switchField('Display class average', 'display_class_average'),
            this.switchField('Compare with class average', 'compare_with_class_average'),
            this.selectField('Grade format', 'grade_format', [{value: 'full', label: 'Full'}, {value: 'short', label: 'Short'}]),
            this.switchField('Display coefficient', 'display_coefficient'),
            this.switchField('Display class min', 'display_class_min'),
            this.switchField('Display class max', 'display_class_max'),
            this.switchField('Display new grade notice', 'display_new_grade_notice'),
            this.numberField('Max grades', 'max_grades'),
            this.switchField('Hide period switch', 'hide_period_switch', false),
            this.defaultPeriodField('Default period', 'default_period', 'grades'),
        ];
    }
}

customElements.define("pronote-grades-card-editor", PronoteGradesCardEditor);
