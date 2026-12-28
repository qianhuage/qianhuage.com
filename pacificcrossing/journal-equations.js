const mathStart = '<math xmlns="http://www.w3.org/1998/Math/MathML" display="block">';
const thetaA = '<msub><mi>θ</mi><mi>A</mi></msub>';
const thetaB = '<msub><mi>θ</mi><mi>B</mi></msub>';
const responseB = '<msubsup><mi>θ</mi><mi>B</mi><mo>*</mo></msubsup>';
const lossB = '<msub><mi>L</mi><mi>B</mi></msub>';

// Authored MathML stays separate from journal prose and renders without a library.
const equations = {
  'closest-approach': {
    label: 'For nonzero relative velocity: time to closest approach equals minus r dot v divided by v dot v. Closest separation equals the norm of r plus v times that time.',
    markup: `${mathStart}<mtable rowspacing="0.8em">
      <mtr><mtd><msup><mi>t</mi><mo>*</mo></msup><mo>=</mo><mo>−</mo><mfrac><mrow><mi mathvariant="bold">r</mi><mo>·</mo><mi mathvariant="bold">v</mi></mrow><msup><mrow><mo>‖</mo><mi mathvariant="bold">v</mi><mo>‖</mo></mrow><mn>2</mn></msup></mfrac></mtd></mtr>
      <mtr><mtd><msup><mi>d</mi><mo>*</mo></msup><mo>=</mo><mo>‖</mo><mi mathvariant="bold">r</mi><mo>+</mo><mi mathvariant="bold">v</mi><msup><mi>t</mi><mo>*</mo></msup><mo>‖</mo></mtd></mtr>
      </mtable></math>`,
  },
  'best-response': {
    label: 'B’s best response to theta A minimizes B’s loss over theta B, with theta A held fixed.',
    markup: `${mathStart}<mrow>${responseB}<mo>(</mo>${thetaA}<mo>)</mo><mo>=</mo><munder><mo>arg min</mo>${thetaB}</munder>${lossB}<mo>(</mo>${thetaB}<mo>,</mo>${thetaA}<mo>)</mo></mrow></math>`,
  },
};

export function createJournalEquation(id) {
  if (!Object.hasOwn(equations, id)) return null;
  const equation = equations[id];
  const panel = document.createElement('div');
  panel.className = 'entry-equation';
  panel.setAttribute('role', 'math');
  panel.setAttribute('aria-label', equation.label);
  panel.innerHTML = equation.markup;
  return panel;
}
