import BasePronoteCardEditor from "./base-editor";

class PronoteAveragesCardEditor extends BasePronoteCardEditor {
    getFields() {
        return [
            this.entityField('Averages entity', 'averages'),
            this.switchField('Display header', 'display_header'),
            this.selectField('Average format', 'average_format', [{value: 'full', label: 'Full'}, {value: 'short', label: 'Short'}]),
            this.switchField('Display class average', 'display_class_average'),
            this.switchField('Compare with class average', 'compare_with_class_average'),
            this.textField('Compare with ratio', 'compare_with_ratio', ''),
            this.switchField('Display class min', 'display_class_min'),
            this.switchField('Display class max', 'display_class_max'),
            this.switchField('Display overall average', 'display_overall_average', true),
            this.switchField('Hide period switch', 'hide_period_switch', false),
            this.defaultPeriodField('Default period', 'default_period', 'averages', 'current', false),
        ];
    }
}

customElements.define("pronote-averages-card-editor", PronoteAveragesCardEditor);
