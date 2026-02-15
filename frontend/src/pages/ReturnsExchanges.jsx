import React from 'react';
import { FaExchangeAlt, FaUndoAlt, FaTruck, FaQuestionCircle } from 'react-icons/fa';

const ReturnsExchanges = () => {
    return (
        <div className="bg-white min-h-screen">
            <div className="max-w-4xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-black tracking-tight text-gray-900 border-b-4 border-indigo-500 pb-4 mb-12 uppercase">
                    Returns & Exchanges
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                    <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
                        <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-indigo-200">
                            <FaUndoAlt className="text-white text-xl" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Easy Returns</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            Not satisfied? Return your items within 7 days of delivery for a full refund or store credit.
                        </p>
                    </div>
                    <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
                        <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center mb-6 shadow-lg shadow-purple-200">
                            <FaExchangeAlt className="text-white text-xl" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Fast Exchanges</h3>
                        <p className="text-gray-600 text-sm leading-relaxed">
                            Need a different size? We offer free exchanges on all apparel items within the first 7 days.
                        </p>
                    </div>
                </div>

                <div className="space-y-12 text-gray-600 leading-relaxed">
                    <section>
                        <h2 className="text-xl font-black text-gray-900 uppercase tracking-widest mb-6 flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs">01</span>
                            Return Policy Overview
                        </h2>
                        <p className="mb-4">
                            We want you to be completely satisfied with your ABDIDO purchase. If for any reason you are not happy with your order,
                            you can return any unworn, unwashed, and undamaged items with original tags attached.
                        </p>
                        <ul className="list-disc pl-6 space-y-2 text-sm">
                            <li>Items must be returned within 7 days of the delivery date.</li>
                            <li>Items must be in original condition with all tags and packaging.</li>
                            <li>Sale items are eligible for store credit only.</li>
                            <li>Hygiene-sensitive items (earrings, undergarments) are non-returnable.</li>
                        </ul>
                    </section>

                    <section>
                        <h2 className="text-xl font-black text-gray-900 uppercase tracking-widest mb-6 flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-gray-900 text-white flex items-center justify-center text-xs">02</span>
                            The Process
                        </h2>
                        <div className="relative border-l-2 border-gray-100 pl-8 ml-4 space-y-8">
                            <div className="relative">
                                <div className="absolute -left-[41px] top-0 w-4 h-4 rounded-full bg-indigo-500 border-4 border-white"></div>
                                <h4 className="font-bold text-gray-900 mb-1">Step 1: Contact Support</h4>
                                <p className="text-sm">Email us at <span className="font-semibold">Aladeabayomi07@gmail.com</span> with your order number and reason for return.</p>
                            </div>
                            <div className="relative">
                                <div className="absolute -left-[41px] top-0 w-4 h-4 rounded-full bg-indigo-500 border-4 border-white"></div>
                                <h4 className="font-bold text-gray-900 mb-1">Step 2: Package Items</h4>
                                <p className="text-sm">Securely pack your items in the original packaging if possible.</p>
                            </div>
                            <div className="relative">
                                <div className="absolute -left-[41px] top-0 w-4 h-4 rounded-full bg-indigo-500 border-4 border-white"></div>
                                <h4 className="font-bold text-gray-900 mb-1">Step 3: Drop Off or Pickup</h4>
                                <p className="text-sm">Ship the package to our hub in Yaba, or schedule a pickup (fees may apply).</p>
                            </div>
                        </div>
                    </section>

                    <section className="bg-indigo-50 p-8 rounded-2xl border border-indigo-100 mt-12">
                        <div className="flex items-start gap-4">
                            <FaQuestionCircle className="text-indigo-600 text-2xl mt-1 shrink-0" />
                            <div>
                                <h3 className="font-black text-indigo-900 uppercase tracking-wide mb-2">Need Help?</h3>
                                <p className="text-indigo-800 text-sm mb-4">
                                    Our support team is available Monday - Friday, 9am - 6pm WAT.
                                </p>
                                <div className="flex flex-wrap gap-4">
                                    <a href="tel:09044060640" className="bg-indigo-600 text-white px-6 py-2 rounded-full text-xs font-bold hover:bg-indigo-700 transition-colors">
                                        Call Us
                                    </a>
                                    <a href="mailto:Aladeabayomi07@gmail.com" className="bg-white text-indigo-600 border border-indigo-200 px-6 py-2 rounded-full text-xs font-bold hover:bg-gray-50 transition-colors">
                                        Email Support
                                    </a>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default ReturnsExchanges;
