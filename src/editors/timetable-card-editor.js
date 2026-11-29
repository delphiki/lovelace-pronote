import BasePronoteCardEditor from "./base-editor";

class PronoteTimetableCardEditor extends BasePronoteCardEditor {
    getFields() {
        return [
            this.entityField('Timetable entity', '(period_s|today_s|tomorrow_s|next_day_s)_timetable'),
            this.switchField('Display as timeline', 'display_as_timeline', false),
            this.switchField('Display header', 'display_header', true),
            this.switchField('Current week only', 'current_week_only', false),
            this.numberField('Max days', 'max_days', null, 1),
            this.switchField('Display classroom', 'display_classroom', true),
            this.switchField('Display teacher', 'display_teacher', true),
            this.switchField('Display day hours', 'display_day_hours', true),
            this.switchField('Display lunch break', 'display_lunch_break', true),
            this.switchField('Dim ended lessons', 'dim_ended_lessons', true),
            this.switchField('Enable slider', 'enable_slider', false),
            this.switchField('Auto switch to next day (if slider enabled)', 'switch_to_next_day', false),
            this.switchField('Display free time slots', 'display_free_time_slots', true),
        ];
    }
}

customElements.define("pronote-timetable-card-editor", PronoteTimetableCardEditor);
