import { useCalculatorWizard } from '@/features/calculator/hooks/useCalculatorWizard.ts';
import { Card } from '@/components/ui/Card.tsx';
import { WizardStepper } from '@/features/calculator/components/WizardStepper.tsx';
import { Step1Incomes } from '@/features/calculator/components/steps/Step1Incomes.tsx';
import { Step2FixedExpenses } from '@/features/calculator/components/steps/Step2FixedExpenses.tsx';
import { Step3Debts } from '@/features/calculator/components/steps/Step3Debts.tsx';
import { Step4Result } from '@/features/calculator/components/steps/Step4Result.tsx';

export function CalculatorWizard() {
  const wizard = useCalculatorWizard();

  return (
    <div className="mx-auto max-w-xl">
      <div className="mb-6">
        <p className="text-sm text-(--text-secondary)">Calculadora mensual</p>
        <h1 className="text-3xl font-extrabold text-(--text-primary)">¿Cómo viene tu mes?</h1>
      </div>

      <Card className="p-6">
        <div className="mb-8">
          <WizardStepper currentStep={wizard.step} />
        </div>
        {wizard.step === 1 && <Step1Incomes {...wizard} />}
        {wizard.step === 2 && <Step2FixedExpenses {...wizard} />}
        {wizard.step === 3 && <Step3Debts {...wizard} />}
        {wizard.step === 4 && <Step4Result state={wizard.state} prevStep={wizard.prevStep} />}
      </Card>
    </div>
  );
}
