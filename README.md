# Lovelace cards for the Pronote integration

Cards to display the data of the [Pronote integration for Home Assistant](https://github.com/delphiki/hass-pronote): timetable, homework, grades, averages, evaluations, absences, delays and menus.

## Installation

The [Pronote integration](https://github.com/delphiki/hass-pronote) must be installed first: the cards read its sensors.

### Using the Home Assistant Marketplace (2026.11 and newer)

Click this button to open the repository in the Marketplace of your Home Assistant, then install **Pronote Cards**:

[![Open your Home Assistant instance and open a repository inside the Home Assistant Community Store.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=delphiki&repository=lovelace-pronote&category=plugin)

Or add it by hand:

1. Go to **Settings** > **Marketplace** and select **Add from link**.
2. Enter `delphiki/lovelace-pronote` and select **Add**. If you are asked for the type, choose **Dashboard**.
3. Install **Pronote Cards**, then reload the browser.

The dashboard resource is added automatically. If you manage your dashboard resources in YAML, the install dialog shows the resource to add.

### Using HACS (2026.10 and older)

The same button opens the repository in HACS. Or add it by hand:

1. In HACS, open the menu (⋮) > **Custom repositories**.
2. Add `https://github.com/delphiki/lovelace-pronote` with the type **Dashboard**.
3. Search for **Pronote Cards** and download it.
4. Reload the browser.

### Manually

1. Download `pronote.js` from the [latest release](https://github.com/delphiki/lovelace-pronote/releases/latest) and copy it to `config/www/`.
2. In **Settings** > **Dashboards** > menu (⋮) > **Resources**, add `/local/pronote.js` as a **JavaScript module**.

## Usage

Add a card from the dashboard editor and search for "Pronote": every card has a visual editor. The cards can also be configured in YAML, with the options below.

The sensors of the integration are named after the child, e.g. `sensor.pronote_LASTNAME_FIRSTNAME_grades`. The cards find the other sensors they need (child name, periods, previous periods) from this name: if you rename the entities, keep the same pattern.

## Cards

### Timetable

![Timetable card example](/doc/images/timetable-card.png "Timetable card example")

```yaml
type: custom:pronote-timetable-card
entity: sensor.pronote_LASTNAME_FIRSTNAME_period_s_timetable
```

Works with all the timetable sensors: `today_s_timetable`, `tomorrow_s_timetable`, `next_day_s_timetable` and `period_s_timetable`.

| Option | Default | Description |
|---|---|---|
| `display_as_timeline` | `false` | Display each day as a vertical timeline, lessons placed by their schedule |
| `display_header` | `true` | Display the card header with the child name |
| `display_classroom` | `true` | Display the classroom |
| `display_teacher` | `true` | Display the teacher |
| `display_day_hours` | `true` | Display the start and end hours of the day |
| `display_lunch_break` | `true` | Display the lunch break |
| `display_free_time_slots` | `true` | Display the free time slots of more than 30 minutes |
| `dim_ended_lessons` | `true` | Dim the lessons that are over |
| `current_week_only` | `false` | Only display the current week |
| `max_days` | `null` | Maximum number of days to display |
| `enable_slider` | `false` | Display one day at a time, with arrows to switch |
| `switch_to_next_day` | `false` | With the slider, show the next day once the lessons of the day are over |

### Homework

![Homework card example](/doc/images/homework-card.png "Homework card example")

```yaml
type: custom:pronote-homework-card
entity: sensor.pronote_LASTNAME_FIRSTNAME_homework
```

Works with `homework` and `period_s_homework`.

| Option | Default | Description |
|---|---|---|
| `display_header` | `true` | Display the card header with the child name |
| `current_week_only` | `true` | Only display the homework of the current week |
| `display_done_homework` | `true` | Display the homework already done |
| `reduce_done_homework` | `true` | Hide the description of the homework already done |
| `enable_slider` | `false` | Display one day at a time, with arrows to switch |

### Grades

![Grades card example](/doc/images/grades-card.png "Grades card example")

```yaml
type: custom:pronote-grades-card
entity: sensor.pronote_LASTNAME_FIRSTNAME_grades
```

| Option | Default | Description |
|---|---|---|
| `display_header` | `true` | Display the card header with the child name |
| `grade_format` | `full` | `full` displays "X/Y", `short` displays "X" |
| `display_date` | `true` | Display the date |
| `display_comment` | `true` | Display the comment |
| `display_coefficient` | `true` | Display the coefficient |
| `display_class_average` | `true` | Display the class average |
| `display_class_min` | `true` | Display the class minimum |
| `display_class_max` | `true` | Display the class maximum |
| `compare_with_class_average` | `true` | Color the grade compared to the class average |
| `compare_with_ratio` | `null` | Color the grade compared to a grade / out of ratio instead, e.g. `0.6` |
| `display_new_grade_notice` | `true` | Highlight the grades of the day |
| `max_grades` | `null` | Maximum number of grades to display |

### Averages

![Averages card example](/doc/images/averages-card.png "Averages card example")

```yaml
type: custom:pronote-averages-card
entity: sensor.pronote_LASTNAME_FIRSTNAME_averages
```

| Option | Default | Description |
|---|---|---|
| `display_header` | `true` | Display the card header with the child name |
| `average_format` | `full` | `full` displays "X/Y", `short` displays "X" |
| `display_overall_average` | `true` | Display the overall average |
| `display_class_average` | `true` | Display the class average |
| `display_class_min` | `true` | Display the class minimum |
| `display_class_max` | `true` | Display the class maximum |
| `compare_with_class_average` | `true` | Color the average compared to the class average |
| `compare_with_ratio` | `null` | Color the average compared to a ratio instead, e.g. `0.6` |

### Evaluations

![Evaluations card example](/doc/images/evaluations-card.png "Evaluations card example")

```yaml
type: custom:pronote-evaluations-card
entity: sensor.pronote_LASTNAME_FIRSTNAME_evaluations
```

| Option | Default | Description |
|---|---|---|
| `display_header` | `true` | Display the card header with the child name |
| `display_description` | `true` | Display the description |
| `display_teacher` | `true` | Display the teacher |
| `display_date` | `true` | Display the date |
| `display_comment` | `true` | Display the comment |
| `display_coefficient` | `true` | Display the coefficient |
| `max_evaluations` | `null` | Maximum number of evaluations to display |
| `mapping_evaluations` | `{}` | Map the abbreviations of your school to the ones of the card (`A+`, `A`, `B`, `C`, `D`, `E`, `Abs`), e.g. `{"TB": "A+", "S": "A"}` |

### Absences

![Absences card example](/doc/images/absences-card.png "Absences card example")

```yaml
type: custom:pronote-absences-card
entity: sensor.pronote_LASTNAME_FIRSTNAME_absences
```

| Option | Default | Description |
|---|---|---|
| `display_header` | `true` | Display the card header with the child name |
| `max_absences` | `null` | Maximum number of absences to display |

### Delays

![Delays card example](/doc/images/delays-card.png "Delays card example")

```yaml
type: custom:pronote-delays-card
entity: sensor.pronote_LASTNAME_FIRSTNAME_delays
```

| Option | Default | Description |
|---|---|---|
| `display_header` | `true` | Display the card header with the child name |
| `max_delays` | `null` | Maximum number of delays to display |

### Menus

```yaml
type: custom:pronote-menus-card
entity: sensor.pronote_LASTNAME_FIRSTNAME_menus
```

| Option | Default | Description |
|---|---|---|
| `display_header` | `true` | Display the card header with the child name |
| `display_menu_name` | `true` | Display the name of the menu |
| `display_labels` | `true` | Display the labels of the dishes |
| `current_week_only` | `false` | Only display the current week |
| `max_days` | `null` | Maximum number of days to display |
| `switch_to_next_day` | `false` | Show the next day after 14:00 |

### Periods

The grades, averages, evaluations, absences and delays cards display a period switcher, to see the previous periods (e.g. "Trimestre 1") or all of them.

| Option | Default | Description |
|---|---|---|
| `hide_period_switch` | `false` | Hide the period switcher |
| `default_period` | `current` | Period displayed first: `current`, `all` (not for averages) or a period id such as `trimestre_1` |
