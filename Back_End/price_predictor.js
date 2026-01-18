import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI("AIzaSyDQk8iOvZvydv7SdHjdmrk02y0ktkTWgUU");
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });


const get_price = async (user_prompt, buy_date) => {
    const prompt = `${user_prompt}. I bought this device on ${buy_date}. If I want to sell it, what amount of money can I get in Indian rupees? Only give the range of money as the result without any description. If there is no product in the real world based on the information given by the user, then give the result as a single word: False.`;

    let result = await model.generateContent(prompt);
    result = result.response.text()
    
    const priceRange = result.replace(/₹|,/g, '').split('-').map(p => p.trim());

    if (priceRange.length === 2) {
        const minPrice = parseFloat(priceRange[0]);
        const maxPrice = parseFloat(priceRange[1]);
        let price = (minPrice + maxPrice) / 2;
        return price
    } else {
        return false
    }

}

export default get_price

