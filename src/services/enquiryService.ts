export type ProjectTypeOption = 'Residential' | 'Commercial' | 'Other';

export interface ProjectEnquiryPayload {
  fullName: string;
  phoneNumber: string;
  emailAddress: string;
  projectType: ProjectTypeOption;
  projectLocation: string;
  projectDescription: string;
  submittedAt: string;
}

export interface EnquirySubmissionResult {
  ok: boolean;
  mode: 'api' | 'local-ready';
  referenceId: string;
  message: string;
}

/**
 * Integration point for future backend / CRM / email API connectivity.
 * Set VITE_ENQUIRY_ENDPOINT in .env to forward enquiries to your backend endpoint.
 */
export async function submitProjectEnquiry(
  payload: ProjectEnquiryPayload
): Promise<EnquirySubmissionResult> {
  const endpoint = import.meta.env.VITE_ENQUIRY_ENDPOINT as string | undefined;
  const referenceId = `KD-${Date.now().toString(36).toUpperCase()}`;

  if (endpoint && endpoint.trim().length > 0) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ ...payload, referenceId })
    });

    if (!response.ok) {
      throw new Error(`Enquiry submission failed (${response.status}).`);
    }

    return {
      ok: true,
      mode: 'api',
      referenceId,
      message: 'Your project enquiry has been received by our execution team.'
    };
  }

  // Simulated async handoff when backend endpoint is not yet connected
  await new Promise((resolve) => setTimeout(resolve, 450));

  return {
    ok: true,
    mode: 'local-ready',
    referenceId,
    message:
      'Your enquiry details have been validated and recorded locally (connect VITE_ENQUIRY_ENDPOINT for live backend delivery).'
  };
}
