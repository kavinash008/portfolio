import { getAccessToken } from './googleAuth';

interface SendEmailParams {
  to: string;
  subject: string;
  body: string;
  senderName?: string;
}

// Convert string to URL-safe base64
function base64UrlEncode(str: string): string {
  // Use UTF-8 safe encoding
  const utf8Bytes = new TextEncoder().encode(str);
  let binary = '';
  for (let i = 0; i < utf8Bytes.length; i++) {
    binary += String.fromCharCode(utf8Bytes[i]);
  }
  const base64 = btoa(binary);
  return base64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

export async function sendEmailViaGmail({
  to,
  subject,
  body,
  senderName,
}: SendEmailParams): Promise<{ success: boolean; messageId?: string; error?: string }> {
  const token = await getAccessToken();
  if (!token) {
    throw new Error('Not authenticated. Please sign in with Google to send via Gmail.');
  }

  // Construct RFC 2822 message
  const rawMessage = [
    `To: ${to}`,
    `Subject: ${subject}`,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset="UTF-8"',
    'Content-Transfer-Encoding: 7bit',
    '',
    body + (senderName ? `\n\nSent by: ${senderName}` : ''),
  ].join('\r\n');

  const encodedMessage = base64UrlEncode(rawMessage);

  const res = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      raw: encodedMessage,
    }),
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    const message = errorData?.error?.message || `Failed to send email (${res.status})`;
    return { success: false, error: message };
  }

  const result = await res.json();
  return { success: true, messageId: result.id };
}
