import { GoogleAuth } from 'google-auth-library';
import { google, sheets_v4 } from 'googleapis';

const SCOPES = ['https://www.googleapis.com/auth/spreadsheets'];

export async function getGoogleSheetsClient(): Promise<sheets_v4.Sheets> {
    const auth = new GoogleAuth({
        keyFile: process.env.GOOGLE_CREDENTIALS_PATH,
        scopes: SCOPES,
    });

    const authClient = await auth.getClient();
    return google.sheets({ version: 'v4', auth: authClient });
}