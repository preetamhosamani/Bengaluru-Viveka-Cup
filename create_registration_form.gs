/**
 * Bengaluru Viveka Cup: creates the team registration Google Form.
 *
 * 1. Open https://script.google.com, signed in to the Google account that should own the form.
 * 2. New project. Delete what is there and paste this whole file.
 * 3. Press Run and allow access when Google asks.
 * 4. The "Execution log" shows the link to paste into registrationLink on the website.
 *
 * Run it once only. Each run creates another form.
 */
function createRegistrationForm() {
  const form = FormApp.create('Bengaluru Viveka Cup: Team Registration');
  form.setTitle('Bengaluru Viveka Cup: Team Registration')
    .setDescription(
      'Tennis-ball cricket, 8 overs a side. 15, 16 and 17 January 2027, 10 am onwards.\n' +
      'TurfKlub Sporting Arena, Rajarajeshwari Nagar, Bengaluru 560098.\n\n' +
      'Entry fee: ₹600 per team. Last date to register: 10 January 2027.\n' +
      'Team: 7 main players including the wicketkeeper, plus 3 substitutes. ' +
      'Every player must be a student aged 18 to 25 with a valid student ID.\n\n' +
      'Questions: 6362766187 or 7624816509\n' +
      'Part of Bengaluru Vivekotsava. Conducted by the Khelo Bharat Forum of ABVP Bengaluru Mahanagar.')
    .setConfirmationMessage('Your team details have been received. For questions, call 6362766187 or 7624816509.')
    .setAllowResponseEdits(true)
    .setProgressBar(true);

  const text = (title, help) => {
    const q = form.addTextItem().setTitle(title).setRequired(true);
    if (help) q.setHelpText(help);
    return q;
  };
  const phoneRule = FormApp.createTextValidation()
    .setHelpText('Enter a 10-digit mobile number.')
    .requireTextMatchesPattern('[6-9][0-9]{9}').build();
  const ageRule = FormApp.createTextValidation()
    .setHelpText('Players must be aged 18 to 25.')
    .requireNumberBetween(18, 25).build();

  text('Team name');
  text('Captain name');
  text('Captain mobile number', '10 digits, without +91').setValidation(phoneRule);

  const player = (label) => {
    form.addSectionHeaderItem().setTitle(label);
    text(label + ': name');
    text(label + ': age').setValidation(ageRule);
    text(label + ': student ID number');
  };

  form.addPageBreakItem().setTitle('Main players');
  player('Wicketkeeper');
  for (let i = 2; i <= 7; i++) player('Player ' + i);

  form.addPageBreakItem().setTitle('Substitutes');
  for (let i = 1; i <= 3; i++) player('Substitute ' + i);

  form.addPageBreakItem().setTitle('Confirm');
  const agree = form.addCheckboxItem().setTitle('Please confirm').setRequired(true);
  const lines = [
    'All 10 players are students aged 18 to 25 and will carry a valid student ID.',
    'We have read the rules of procedure, and know that a team that disobeys them will be disqualified.'
  ];
  agree.setChoices(lines.map((l) => agree.createChoice(l)));
  agree.setValidation(FormApp.createCheckboxValidation()
    .setHelpText('Tick both boxes to continue.').requireSelectExactly(2).build());

  const sheet = SpreadsheetApp.create('Bengaluru Viveka Cup: Registrations');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, sheet.getId());

  Logger.log('PASTE THIS ON THE WEBSITE: ' + form.getPublishedUrl());
  Logger.log('Edit the form: ' + form.getEditUrl());
  Logger.log('See registrations: ' + sheet.getUrl());
}
