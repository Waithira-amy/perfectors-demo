"use client";

export default function MpesaCheckout() {
  const handleMpesaClick = () => {
    alert("Initiating Safaricom Daraja API...");
    setTimeout(() => {
      alert("📲 M-PESA STK PUSH SENT!\n\nPlease check your phone to confirm the payment.");
    }, 1500);
  };

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-8 max-w-sm mx-auto relative overflow-hidden group shadow-xl">
      {/* Intense Gold Edge Light */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-perfectorGold to-transparent" />
      
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-perfectorNavy font-bold">Standard Ticket</h3>
        <span className="text-xs px-2 py-1 bg-gray-100 text-perfectorNavy font-medium rounded-md border border-gray-200">Live Event</span>
      </div>
      
      <div className="mb-8">
        <p className="text-sm text-gray-500 mb-1">Total Amount</p>
        <p className="text-4xl font-light text-perfectorNavy tracking-tight">KES 500<span className="text-lg text-perfectorGold font-bold">.00</span></p>
      </div>
      
      <button 
        onClick={handleMpesaClick}
        className="w-full px-4 py-3 bg-perfectorNavy border border-transparent text-white text-sm font-medium rounded-xl hover:bg-perfectorGold transition-all flex items-center justify-between shadow-md hover:shadow-lg"
      >
        <span>Pay with M-Pesa</span>
        <span className="w-2 h-2 rounded-full bg-[#4CAF50] animate-pulse shadow-[0_0_8px_#4CAF50]"></span>
      </button>
    </div>
  );
}