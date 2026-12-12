import dotenv from 'dotenv'
dotenv.config();

export const Environment={
    baseUrl:process.env.BASE_URL || 'https://www.sreenidhirajakrishnan.com',
    browser:process.env.BROWSER || 'chromium',
    headless:process.env.HEADLESS || 'true'
};
