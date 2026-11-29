import BasePronoteCardEditor from "./base-editor";

class PronoteHomeworkCardEditor extends BasePronoteCardEditor {
    getFields() {
        return [
            this.entityField('Homework entity', 'homework'),
            this.switchField('Display header', 'display_header'),
            this.switchField('Current week only', 'current_week_only'),
            this.switchField('Reduce done homework', 'reduce_done_homework'),
            this.switchField('Display done homework', 'display_done_homework'),
            this.switchField('Enable slider', 'enable_slider', false),
        ];
    }
}

customElements.define("pronote-homework-card-editor", PronoteHomeworkCardEditor);
