// The four steps of "How it works" on the software pages: name, short hint, and the line under the drawing.
// In Figma only the lines "Array optimized" and "Surround and overhead layers" exist; the others are proposals.
export interface HowItWorks {
  title: string;                       // for screen readers, not shown (Figma has no heading here)
  drawing: 'venue' | 'hall';
  start: number;                       // the step Figma shows; also the first one with reduced motion
  steps: [name: string, hint: string, status: string][];
}

export const howItWorks: Record<string, HowItWorks> = {
  arrayintelligence: {
    title: 'How ArrayIntelligence works', drawing: 'venue', start: 1,
    steps: [
      ['Room Design', 'Draw the venue', 'Venue drawn'],
      ['Simulation', 'Predict and optimize', 'Array optimized'],
      ['Control', 'Deploy on Milan', 'Deployed on Milan'],
      ['Metering', 'Monitor live', 'Monitoring live'],
    ],
  },
  fletchermachine: {
    title: 'How FletcherMachine renders sound', drawing: 'hall', start: 2,
    steps: [
      ['Objects', 'Place every source', 'Sources placed as objects'],
      ['Frontal', 'Wide coherent zone', 'Frontal layer'],
      ['Immersive', 'Surround and overhead', 'Surround and overhead layers'],
      ['Spaces', 'Built-in reverb', 'Reverb added'],
    ],
  },
};
