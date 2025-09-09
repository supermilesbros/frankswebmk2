interface InquiryData {
  name: string
  email: string
  phone?: string
  subject: string
  message: string
  preferredDate?: string
  groupSize?: number
  equipmentType?: string
  organization?: string
  eventType?: string
  preferredContact?: string
  newsletter?: boolean
}

interface InquiryResponse {
  id: string
  status: 'sent' | 'failed'
  message: string
  timestamp: string
}

export const useInquiry = () => {
  const inquiries = ref<InquiryData[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  /**
   * Submit an inquiry form
   */
  const submitInquiry = async (data: InquiryData): Promise<InquiryResponse> => {
    loading.value = true
    error.value = null

    try {
      // Simulate API call to send email
      await new Promise(resolve => setTimeout(resolve, 1000))

      // Generate inquiry ID
      const inquiryId = `INQ${Date.now()}`

      // In a real app, this would:
      // 1. Send email to business
      // 2. Send confirmation email to customer
      // 3. Store inquiry in database
      // 4. Trigger any automated workflows

      // Mock email sending logic
      const emailSent = await sendInquiryEmail(data)
      const confirmationSent = await sendConfirmationEmail(data)

      if (!emailSent || !confirmationSent) {
        throw new Error('Failed to send email notifications')
      }

      // Store inquiry locally (in real app, this would be in database)
      const inquiry = {
        ...data,
        id: inquiryId,
        timestamp: new Date().toISOString()
      }
      inquiries.value.push(inquiry)

      return {
        id: inquiryId,
        status: 'sent',
        message: 'Your inquiry has been sent successfully. We\'ll get back to you within 24 hours.',
        timestamp: new Date().toISOString()
      }

    } catch (err) {
      error.value = err instanceof Error ? err.message : 'Failed to send inquiry'
      
      return {
        id: '',
        status: 'failed',
        message: 'There was an error sending your inquiry. Please try again or contact us directly.',
        timestamp: new Date().toISOString()
      }
    } finally {
      loading.value = false
    }
  }

  /**
   * Send inquiry email to business
   */
  const sendInquiryEmail = async (data: InquiryData): Promise<boolean> => {
    // Simulate email service call
    await new Promise(resolve => setTimeout(resolve, 500))

    // In a real app, this would use an email service like:
    // - SendGrid
    // - Mailgun
    // - AWS SES
    // - Nodemailer with SMTP

    console.log('Sending inquiry email to business:', {
      to: 'info@frankslivery.com',
      subject: `New Inquiry: ${getSubjectLabel(data.subject)}`,
      from: data.email,
      customerName: data.name,
      inquiryType: data.subject,
      message: data.message,
      contactInfo: {
        email: data.email,
        phone: data.phone
      },
      rentalDetails: {
        preferredDate: data.preferredDate,
        groupSize: data.groupSize,
        equipmentType: data.equipmentType
      },
      groupDetails: {
        organization: data.organization,
        eventType: data.eventType
      },
      preferredContact: data.preferredContact
    })

    // Simulate success/failure
    return Math.random() > 0.05 // 95% success rate
  }

  /**
   * Send confirmation email to customer
   */
  const sendConfirmationEmail = async (data: InquiryData): Promise<boolean> => {
    // Simulate email service call
    await new Promise(resolve => setTimeout(resolve, 300))

    console.log('Sending confirmation email to customer:', {
      to: data.email,
      subject: 'Thank you for contacting Frank\'s Livery',
      customerName: data.name,
      inquiryType: getSubjectLabel(data.subject),
      message: generateConfirmationMessage(data),
      nextSteps: getNextSteps(data.subject)
    })

    // Simulate success/failure
    return Math.random() > 0.02 // 98% success rate
  }

  /**
   * Get all inquiries (for admin purposes)
   */
  const getInquiries = (): InquiryData[] => {
    return inquiries.value
  }

  /**
   * Get inquiries by email
   */
  const getInquiriesByEmail = (email: string): InquiryData[] => {
    return inquiries.value.filter(inquiry => inquiry.email === email)
  }

  /**
   * Subscribe to newsletter
   */
  const subscribeToNewsletter = async (email: string, name?: string): Promise<boolean> => {
    loading.value = true

    try {
      // Simulate newsletter subscription API call
      await new Promise(resolve => setTimeout(resolve, 800))

      console.log('Newsletter subscription:', { email, name })

      // In a real app, this would integrate with:
      // - Mailchimp
      // - Constant Contact
      // - SendGrid Marketing
      // - Custom newsletter system

      return true
    } catch (err) {
      error.value = 'Failed to subscribe to newsletter'
      return false
    } finally {
      loading.value = false
    }
  }

  /**
   * Helper function to get subject label
   */
  const getSubjectLabel = (subject: string): string => {
    const labels: Record<string, string> = {
      general: 'General Inquiry',
      reservation: 'Reservation Request',
      equipment: 'Equipment Question',
      group: 'Group Booking',
      pricing: 'Pricing Information',
      tour: 'Guided Tour Inquiry',
      purchase: 'Equipment Purchase',
      feedback: 'Feedback/Complaint',
      weather: 'Weather/Conditions',
      accessibility: 'Accessibility Needs',
      other: 'Other'
    }
    return labels[subject] || 'Inquiry'
  }

  /**
   * Generate confirmation message based on inquiry type
   */
  const generateConfirmationMessage = (data: InquiryData): string => {
    const baseMessage = `Thank you for contacting Frank's Livery! We've received your ${getSubjectLabel(data.subject).toLowerCase()} and will respond within 24 hours.`

    const specificMessages: Record<string, string> = {
      reservation: 'We\'ll check availability for your requested dates and get back to you with confirmation and pickup details.',
      group: 'Our team will review your group booking requirements and provide a customized quote and availability.',
      equipment: 'Our equipment experts will provide detailed information to help you choose the right gear for your adventure.',
      pricing: 'We\'ll send you current pricing information and any available discounts or package deals.',
      tour: 'Our guide team will contact you to discuss tour options, scheduling, and group requirements.'
    }

    const specificMessage = specificMessages[data.subject]
    return specificMessage ? `${baseMessage} ${specificMessage}` : baseMessage
  }

  /**
   * Get next steps based on inquiry type
   */
  const getNextSteps = (subject: string): string[] => {
    const commonSteps = [
      'We\'ll review your inquiry and respond within 24 hours',
      'Check your email (including spam folder) for our response'
    ]

    const specificSteps: Record<string, string[]> = {
      reservation: [
        ...commonSteps,
        'Have your preferred backup dates ready',
        'Bring valid ID and signed waiver for pickup'
      ],
      group: [
        ...commonSteps,
        'Prepare final headcount and any special requirements',
        'Consider booking early for popular dates'
      ],
      equipment: [
        ...commonSteps,
        'Visit our location to see equipment in person',
        'Ask about our equipment orientation sessions'
      ]
    }

    return specificSteps[subject] || commonSteps
  }

  return {
    inquiries: readonly(inquiries),
    loading: readonly(loading),
    error: readonly(error),
    submitInquiry,
    getInquiries,
    getInquiriesByEmail,
    subscribeToNewsletter,
    getSubjectLabel
  }
}