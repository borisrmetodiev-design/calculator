export async function loadCalculatorData() {
  const [buttonsRes, shiftRes] = await Promise.all([
    fetch('data/buttons.json'),
    fetch('data/shift-mappings.json')
  ]);
  const [buttons, shiftData] = await Promise.all([
    buttonsRes.json(),
    shiftRes.json()
  ]);

  return {
    buttons,
    shiftMappings: shiftData.shiftMappings,
    shiftOnlyButtons: shiftData.shiftOnlyButtons
  };
}
