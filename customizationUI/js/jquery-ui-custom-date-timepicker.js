/* Norwegian initialisation for the jQuery UI date and timepicker plugin. */

/* Helps with translations of the calendar widget to Norwegian. */

(function ($) {

  if ($.datepicker) {
    $.datepicker.regional.no = {
      closeText: "Lukk",
      prevText: "Forrige",
      nextText: "Neste",
      currentText: "I dag",
      monthNames: ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "desember"],
      monthNamesShort: ["jan", "feb", "mar", "apr", "mai", "jun", "jul", "aug", "sep", "okt", "nov", "des"],
      dayNames: ["søndag", "mandag", "tirsdag", "onsdag", "torsdag", "fredag", "lørdag"],
      dayNamesShort: ["søn", "man", "tir", "ons", "tor", "fre", "lør"],
      dayNamesMin: ["sø", "ma", "ti", "on", "to", "fr", "lø"],
      weekHeader: "Uke",
      dateFormat: "dd.mm.yy",
      firstDay: 1,
      isRTL: false,
      showMonthAfterYear: false,
      yearSuffix: ""
    };
    $.datepicker.setDefaults($.datepicker.regional.no);
  }

  if ($.timepicker) {
    $.timepicker.regional = $.timepicker.regional || {};
    $.timepicker.regional.no = {
      currentText: "Nå",
      closeText: "Ferdig",
      timeOnlyTitle: "Velg tidspunkt",
      timeText: "Tid",
      hourText: "Time",
      minuteText: "Minutt",
      secondText: "Sekund",
      millisecText: "Millisekund",
      microsecText: "Mikrosekund",
      timezoneText: "Tidssone",
      isRTL: false,
      amNames: ["AM", "A"],
      pmNames: ["PM", "P"],
      timeFormat: "HH:mm",
      timeSuffix: ""
    };
    $.timepicker.setDefaults($.timepicker.regional.no);
  }
})(jQuery);