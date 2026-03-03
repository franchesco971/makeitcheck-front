import React from 'react'

interface StepsProgressProps {
  currentStep: number
  steps: Array<{ number: number; label: string }>
}

const StepsProgress: React.FC<StepsProgressProps> = ({ currentStep, steps }) => {
  return (
    <div className="flex items-center justify-between">
      {steps.map((step, index) => (
        <React.Fragment key={step.number}>
          <div className="flex flex-col items-center flex-1">
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center font-bold transition-all duration-300 ${
                step.number === currentStep
                  ? 'bg-primary text-dark shadow-lg shadow-primary/50'
                  : step.number < currentStep
                  ? 'bg-primary/30 text-primary'
                  : 'bg-dark-lighter text-gray-500 border-2 border-gray-700'
              }`}
            >
              {step.number < currentStep ? (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                step.number
              )}
            </div>
            <span
              className={`mt-2 text-sm font-medium ${
                step.number === currentStep
                  ? 'text-primary'
                  : step.number < currentStep
                  ? 'text-primary/70'
                  : 'text-gray-500'
              }`}
            >
              {step.label}
            </span>
          </div>
          {index < steps.length - 1 && (
            <div
              className={`h-1 flex-1 mx-4 rounded transition-all duration-300 ${
                step.number < currentStep ? 'bg-primary/30' : 'bg-gray-700'
              }`}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  )
}

export default StepsProgress
