import { createFileRoute } from '@tanstack/react-router';
import { CalculatorWizard } from '@/features/calculator/components/CalculatorWizard.tsx';

export const Route = createFileRoute('/_authenticated/calculator')({
  component: CalculatorPage,
});

function CalculatorPage() {
  return <CalculatorWizard />;
}
