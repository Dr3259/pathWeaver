'use server';

import { assessModuleComprehension } from '@/ai/flows/assess-module-comprehension';
import { z } from 'zod';

const assessmentSchema = z.object({
  moduleContent: z.string(),
  userResponse: z.string(),
  assessmentType: z.enum(['quiz', 'exercise', 'problem-solving']),
});

export async function handleAssessment(prevState: any, formData: FormData) {
  try {
    const parsedData = assessmentSchema.safeParse({
      moduleContent: formData.get('moduleContent'),
      userResponse: formData.get('userResponse'),
      assessmentType: 'problem-solving',
    });

    if (!parsedData.success) {
      return { success: false, message: 'Invalid input.' };
    }

    const result = await assessModuleComprehension(parsedData.data);

    return {
      success: true,
      isReady: result.isReadyToUnlockNextModule,
      reasoning: result.reasoning,
    };
  } catch (error) {
    console.error('Assessment failed:', error);
    return { success: false, message: 'An error occurred during assessment. Please try again.' };
  }
}
