import { GoogleGenAI } from "@google/genai";
import { SupportCategory, SupportRequest, GeneratedEmail } from "../types";

const ai = new GoogleGenAI({ apiKey: "AIzaSyA4lvRKTJ_dLQc5b-i70qMq35GWs3QACEA" });

export async function generateSupportEmail(request: SupportRequest): Promise<GeneratedEmail> {
  const { phoneNumber, userName, category, details } = request;

  let prompt = "";
  
  switch (category) {
    case SupportCategory.UNBAN_APPEAL:
      prompt = `Buat email profesional ke WhatsApp Support untuk mengajukan banding atas pemblokiran nomor telepon. 
      Nama Pengguna: ${userName}.
      Nomor: ${phoneNumber}. 
      Konteks: ${details || "Pengguna menyatakan tidak melanggar ketentuan layanan."}.
      Email harus diakhiri dengan salam penutup "Hormat saya," diikuti dengan "${userName}".
      Keluaran HARUS dalam Bahasa Indonesia.
      Kembalikan dalam format JSON dengan kunci 'subject' dan 'body'.`;
      break;
    case SupportCategory.STOLEN_PHONE:
      prompt = `Buat email profesional ke WhatsApp Support untuk melaporkan telepon yang hilang atau dicuri. 
      Nama Pengguna: ${userName}.
      Nomor: ${phoneNumber}. 
      Detail: ${details}.
      Minta deaktivasi akun segera.
      Email harus diakhiri dengan salam penutup "Hormat saya," diikuti dengan "${userName}".
      Keluaran HARUS dalam Bahasa Indonesia.
      Kembalikan dalam format JSON dengan kunci 'subject' dan 'body'.`;
      break;
    case SupportCategory.ACCOUNT_DEACTIVATION:
      prompt = `Buat email profesional ke WhatsApp Support untuk meminta deaktivasi akun secara manual. 
      Nama Pengguna: ${userName}.
      Nomor: ${phoneNumber}. 
      Alasan: ${details}.
      Email harus diakhiri dengan salam penutup "Hormat saya," diikuti dengan "${userName}".
      Keluaran HARUS dalam Bahasa Indonesia.
      Kembalikan dalam format JSON dengan kunci 'subject' dan 'body'.`;
      break;
    default:
      prompt = `Buat email profesional ke WhatsApp Support. 
      Nama Pengguna: ${userName}.
      Nomor: ${phoneNumber}. 
      Masalah: ${details}.
      Email harus diakhiri dengan salam penutup "Hormat saya," diikuti dengan "${userName}".
      Keluaran HARUS dalam Bahasa Indonesia.
      Kembalikan dalam format JSON dengan kunci 'subject' and 'body'.`;
  }

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
    }
  });

  const result = JSON.parse(response.text || "{}");
  return {
    subject: result.subject || "Permintaan Dukungan WhatsApp",
    body: result.body || `Mohon bantuannya terkait akun saya.\n\nHormat saya,\n${userName}`
  };
}
