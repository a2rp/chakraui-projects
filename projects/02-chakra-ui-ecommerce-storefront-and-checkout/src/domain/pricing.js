export const calculateCartTotals = (lines, { promoPercent = 0, freeShippingThreshold = 75, shippingFee = 7 } = {}) => {
    const subtotal = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);
    const discount = Math.round(subtotal * promoPercent) / 100;
    const shipping = subtotal - discount >= freeShippingThreshold || subtotal === 0 ? 0 : shippingFee;
    return { subtotal, discount, shipping, total: subtotal - discount + shipping };
};
