'use server';

import { z } from 'zod';

// Schema de validação
const contactSchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  email: z.string().email('Email inválido'),
  phone: z.string().optional(),
  company: z.string().optional(),
  subject: z.string().min(5, 'Assunto deve ter pelo menos 5 caracteres'),
  message: z.string().min(10, 'Mensagem deve ter pelo menos 10 caracteres'),
});

export async function submitContactForm(formData: FormData) {
  try {
    // Extrair dados do FormData
    const rawData = {
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      phone: formData.get('phone') as string,
      company: formData.get('company') as string,
      subject: formData.get('subject') as string,
      message: formData.get('message') as string,
    };

    // Validar dados
    const validatedData = contactSchema.parse(rawData);

    // Simulação de sucesso (implemente Resend depois)
    console.log('📧 Dados do formulário recebidos:', validatedData);

    // Retornar sucesso
    return {
      success: true,
      message: 'Mensagem enviada com sucesso! Entraremos em contato em breve.'
    };

  } catch (error) {
    console.error('❌ Erro no formulário:', error);

    if (error instanceof z.ZodError) {
      // ✅ CORREÇÃO AQUI: Use error.issues em vez de error.errors
      const firstError = error.issues[0];
      return { success: false, message: firstError.message };
    }

    return {
      success: false,
      message: 'Erro ao processar formulário. Tente novamente.'
    };
  }
}