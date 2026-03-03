import React from 'react'
import { render, screen, fireEvent } from '@testing-library/react'
import ProviderDetailsModal from '../ProviderDetailsModal'

const mockProvider = {
  id: 1,
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  phoneNumber: '+33612345678',
  job: {
    id: 1,
    label: 'Photographe'
  },
  rate: {
    id: 1,
    hourRate: 50,
    dayRate: 350
  },
  isAvailable: true,
  availabilityStatus: 'available'
}

describe('ProviderDetailsModal', () => {
  const mockOnClose = jest.fn()
  const mockOnSelect = jest.fn()

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('should not render when isOpen is false', () => {
    render(
      <ProviderDetailsModal
        provider={mockProvider}
        isOpen={false}
        onClose={mockOnClose}
        onSelect={mockOnSelect}
      />
    )

    expect(screen.queryByText('John Doe')).not.toBeInTheDocument()
  })

  it('should render provider details when isOpen is true', () => {
    render(
      <ProviderDetailsModal
        provider={mockProvider}
        isOpen={true}
        onClose={mockOnClose}
        onSelect={mockOnSelect}
      />
    )

    expect(screen.getByText('John Doe')).toBeInTheDocument()
    expect(screen.getByText('Photographe')).toBeInTheDocument()
    expect(screen.getByText('john.doe@example.com')).toBeInTheDocument()
    expect(screen.getByText('+33612345678')).toBeInTheDocument()
  })

  it('should display availability status correctly', () => {
    render(
      <ProviderDetailsModal
        provider={mockProvider}
        isOpen={true}
        onClose={mockOnClose}
        onSelect={mockOnSelect}
      />
    )

    expect(screen.getByText('Disponible')).toBeInTheDocument()
    expect(screen.getByText('Pour les dates du projet')).toBeInTheDocument()
  })

  it('should display rates correctly', () => {
    render(
      <ProviderDetailsModal
        provider={mockProvider}
        isOpen={true}
        onClose={mockOnClose}
        onSelect={mockOnSelect}
      />
    )

    expect(screen.getByText(/50€/)).toBeInTheDocument()
    expect(screen.getByText(/350€/)).toBeInTheDocument()
  })

  it('should call onClose when close button is clicked', () => {
    render(
      <ProviderDetailsModal
        provider={mockProvider}
        isOpen={true}
        onClose={mockOnClose}
        onSelect={mockOnSelect}
      />
    )

    const closeButton = screen.getByText('Fermer')
    fireEvent.click(closeButton)

    expect(mockOnClose).toHaveBeenCalledTimes(1)
  })

  it('should call onSelect and onClose when select button is clicked', () => {
    render(
      <ProviderDetailsModal
        provider={mockProvider}
        isOpen={true}
        onClose={mockOnClose}
        onSelect={mockOnSelect}
      />
    )

    const selectButton = screen.getByText('Sélectionner ce prestataire')
    fireEvent.click(selectButton)

    expect(mockOnSelect).toHaveBeenCalledWith(mockProvider.id)
    expect(mockOnClose).toHaveBeenCalledTimes(1)
  })

  it('should call onClose when backdrop is clicked', () => {
    const { container } = render(
      <ProviderDetailsModal
        provider={mockProvider}
        isOpen={true}
        onClose={mockOnClose}
        onSelect={mockOnSelect}
      />
    )

    const backdrop = container.querySelector('.fixed.inset-0')
    if (backdrop) {
      fireEvent.click(backdrop)
      expect(mockOnClose).toHaveBeenCalledTimes(1)
    }
  })

  it('should not call onClose when modal content is clicked', () => {
    const { container } = render(
      <ProviderDetailsModal
        provider={mockProvider}
        isOpen={true}
        onClose={mockOnClose}
        onSelect={mockOnSelect}
      />
    )

    const modalContent = container.querySelector('.bg-dark-lighter')
    if (modalContent) {
      fireEvent.click(modalContent)
      expect(mockOnClose).not.toHaveBeenCalled()
    }
  })

  it('should display unavailable status when provider is not available', () => {
    const unavailableProvider = {
      ...mockProvider,
      isAvailable: false,
      availabilityStatus: 'unavailable'
    }

    render(
      <ProviderDetailsModal
        provider={unavailableProvider}
        isOpen={true}
        onClose={mockOnClose}
        onSelect={mockOnSelect}
      />
    )

    expect(screen.getByText('Non disponible')).toBeInTheDocument()
  })

  it('should render email as mailto link', () => {
    render(
      <ProviderDetailsModal
        provider={mockProvider}
        isOpen={true}
        onClose={mockOnClose}
        onSelect={mockOnSelect}
      />
    )

    const emailLink = screen.getByText('john.doe@example.com').closest('a')
    expect(emailLink).toHaveAttribute('href', 'mailto:john.doe@example.com')
  })

  it('should render phone as tel link', () => {
    render(
      <ProviderDetailsModal
        provider={mockProvider}
        isOpen={true}
        onClose={mockOnClose}
        onSelect={mockOnSelect}
      />
    )

    const phoneLink = screen.getByText('+33612345678').closest('a')
    expect(emailLink).toHaveAttribute('href', 'tel:+33612345678')
  })
})
