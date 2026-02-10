"use client";
import React, { useState } from 'react';
import { MessageSquare, Star, Send, X } from 'lucide-react';
import Button from '@/src/components/ui/button/Button';
import DonationButton from '@/src/components/ui/button/DonationButton';

const FeedbackComponent = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [rating, setRating] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOpenModal = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setFeedback('');
    setRating(0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!feedback.trim()) {
      alert('Please share your feedback before submitting.');
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      console.log('Feedback submitted:', { feedback, rating });
      alert('Thank you for your feedback!');
      handleCloseModal();
    } catch (error) {
      console.error('Error submitting feedback:', error);
      alert('Failed to submit feedback. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStarClick = (index) => {
    setRating(index + 1);
  };

  return (
    <>
      {/* Main Component */}
      <section className="px-8 bg-gradient-to-r from-brand-500 to-brand-300 dark:bg-gray-800 py-10 rounded-2xl shadow-xl">
        <div className="">
          <div className=" flex justify-between items-center sm:flex-row flex-col gap-5">

            {/* Title */}
            <div>
              <h2 className="text-3xl sm:text-2xl font-extrabold text-white dark:text-white">
                Talk to us
              </h2>
              <p className=' font-bold text-white dark:text-white'>We would love to know your thoughts</p>
            </div>

            {/* Button */}
            <Button
              onClick={handleOpenModal}
              className="group px-8 py-3 rounded-full bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 text-white font-medium text-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <span className="flex items-center gap-3">
                Leave us a Message
                <Send className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Button>
          </div>
        </div>
      </section>

      {/* Feedback Modal */}
      {isModalOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-99 transition-opacity "
            onClick={handleCloseModal}
          />

          {/* Modal */}
          <div className="fixed inset-0 z-99 flex items-center justify-center p-4 ">
            <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-lg transform transition-all duration-300 scale-100 opacity-100 h-[80vh] sm:overflow-hidden overflow-y-scroll">
              {/* Modal Header */}
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                   
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        Share Your Feedback
                      </h3>
                    </div>
                  </div>
                  <button
                    onClick={handleCloseModal}
                    className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                  >
                    <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                  </button>
                </div>
              </div>

              {/* Modal Content */}
              <form onSubmit={handleSubmit}>
                <div className="p-6">
                  {/* Feedback Label */}
                  <label className="block mb-2 text-md font-semibold text-gray-900 dark:text-white">
                    Your Feedback
                  </label>

                  {/* Feedback Input */}
                  <div className="mb-0">
                    <textarea
                      value={feedback}
                      onChange={(e) => setFeedback(e.target.value)}
                      placeholder="Please share your thoughts, suggestions, or feedback..."
                      rows={5}
                      className="w-full px-4 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-brand-500 dark:focus:border-brand-400 focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 transition-all duration-200 resize-none"
                    />
                  
                  </div>

                  {/* Divider */}
                  <div className="my-2 border-t border-gray-200 dark:border-gray-700" />

                  {/* Rating Section */}
                  <div className="mb-8">
                    <label className="block mb-4 text-lg font-semibold text-gray-900 dark:text-white">
                      Overall Experience
                    </label>

                    {/* Stars */}
                    <div className="flex items-center gap-2 mb-4">
                      {[...Array(5)].map((_, index) => (
                        <button
                          key={index}
                          onClick={() => handleStarClick(index)}
                          className="p-1 transition-transform duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:focus:ring-brand-400/20 rounded-full"
                        >
                          <Star
                            className={`w-6 h-6 ${index < rating
                              ? 'fill-brand-500 text-brand-500 dark:fill-brand-400 dark:text-brand-400'
                              : 'text-gray-300 dark:text-gray-600'
                              }`}
                          />
                        </button>
                      ))}
                    </div>

                    {/* Rating Text */}
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      {rating === 0
                        ? 'Select a rating'
                        : `${rating} star${rating > 1 ? 's' : ''} selected`
                      }
                    </p>
                  </div>

                  {/* Submit Button */}
                  <DonationButton
                    disabled={isSubmitting}
                    className="w-full group py-4 rounded-xl bg-gradient-to-r from-brand-500 to-brand-600 hover:from-brand-600 hover:to-brand-700 text-white font-medium text-lg transition-all duration-300 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span className="flex items-center justify-center gap-3">
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          Submit Feedback
                          <Send className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                        </>
                      )}
                    </span>
                  </DonationButton>

            
                </div>
              </form>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default FeedbackComponent;