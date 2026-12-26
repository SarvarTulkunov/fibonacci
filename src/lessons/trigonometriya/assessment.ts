export function exercise(alt: boolean) {
  return alt
    ? {
        d: 210,
        sign: '(−, −)',
        axis: 180,
        point: '(−1, 0)',
        quadrant: 'III',
        explain: 'Nuqta chapda va pastda.',
      }
    : {
        d: 150,
        sign: '(+, −)',
        axis: 270,
        point: '(0, −1)',
        quadrant: 'II',
        explain: 'Nuqta chapda va yuqorida.',
      }
}
