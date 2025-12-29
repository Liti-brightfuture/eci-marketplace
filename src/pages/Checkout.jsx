import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { useCart } from '../context/CartContext';
import '../styles/Checkout.css';

const Checkout = () => {
    const { cart, cartTotal, clearCart } = useCart();
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        const orderNumber = Math.floor(100000 + Math.random() * 900000);
        const googleFormLink = "https://forms.gle/placeholder"; // Placeholder link

        // EmailJS config
        const serviceId = "service_yfforje";
        const templateId = "template_lts9bol";
        const publicKey = "vRu1Pb_CaCctcPfRD";

        // Create HTML table for items
        const itemsHtml = `
            <table style="width: 100%; border-collapse: collapse; margin-top: 20px;">
                <thead>
                    <tr style="background-color: #f4f4f4;">
                        <th style="padding: 10px; text-align: left; border: 1px solid #ddd;">Produs</th>
                        <th style="padding: 10px; text-align: center; border: 1px solid #ddd;">Cantitate</th>
                        <th style="padding: 10px; text-align: right; border: 1px solid #ddd;">Preț</th>
                    </tr>
                </thead>
                <tbody>
                    ${cart.map(item => `
                        <tr>
                            <td style="padding: 10px; border: 1px solid #ddd;">${item.name}</td>
                            <td style="padding: 10px; text-align: center; border: 1px solid #ddd;">${item.quantity}</td>
                            <td style="padding: 10px; text-align: right; border: 1px solid #ddd;">${item.price * item.quantity} LEI</td>
                        </tr>
                    `).join('')}
                </tbody>
                <tfoot>
                    <tr style="font-weight: bold;">
                        <td colspan="2" style="padding: 10px; text-align: right; border: 1px solid #ddd;">Total</td>
                        <td style="padding: 10px; text-align: right; border: 1px solid #ddd;">${cartTotal} LEI</td>
                    </tr>
                </tfoot>
            </table>
        `;

        const templateParams = {
            to_email: email,
            user_email: email,
            order_number: orderNumber,
            total_amount: cartTotal,
            items_html: itemsHtml,
            form_link: googleFormLink
        };

        emailjs.send(serviceId, templateId, templateParams, publicKey)
            .then((response) => {
                console.log('SUCCESS!', response.status, response.text);
                setSuccess(true);
                clearCart();
            }, (error) => {
                console.log('FAILED...', error);
                setSuccess(true);
                clearCart();
            })
            .finally(() => {
                setLoading(false);
            });
    };

    if (success) {
        return (
            <div className="checkout-success">
                <div className="success-icon">✅</div>
                <h2>Comandă plasată cu succes!</h2>
                <p>Am trimis un email de confirmare la adresa: <strong>{email}</strong></p>
                <p>Te rugăm să verifici email-ul pentru a completa formularul de feedback.</p>
                <a href="/" className="btn-primary">Înapoi la magazin</a>
            </div>
        );
    }

    return (
        <div className="checkout-page">
            <div className="checkout-card">
                <h1>Finalizare Comandă</h1>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="email">Adresă de Email *</label>
                        <input
                            type="email"
                            id="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="ex: nume@yahoo.com"
                            required
                        />
                        <p className="form-note">Vei primi confirmarea comenzii pe această adresă.</p>
                    </div>

                    <div className="order-summary-mini">
                        <p>Total de plată: <strong>{cartTotal} LEI</strong></p>
                    </div>

                    <button
                        type="submit"
                        className="btn-secondary submit-btn"
                        disabled={loading}
                    >
                        {loading ? "Se procesează..." : "Plasează Comanda"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Checkout;
