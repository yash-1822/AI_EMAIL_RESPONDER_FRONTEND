import { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';

const EmailReplyGenerator = () => {
  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [generatedReply, setGeneratedReply] = useState('');

  const toneOptions = [
    { value: '', label: 'Select a tone...' },
    { value: 'casual', label: 'Casual' },
    { value: 'formal', label: 'Formal' },
    { value: 'professional', label: 'Professional' },
    { value: 'friendly', label: 'Friendly' },
    { value: 'apologetic', label: 'Apologetic' },
  ];

  // const handleGenerateReply = async () => {
  //   setIsLoading(true);
  //   setGeneratedReply('');

  //   await new Promise((resolve) => setTimeout(resolve, 2000));

  //   const replies = {
  //     casual: `Hey there!\n\nThanks for reaching out! I got your message and appreciate you taking the time to write.\n\nI'll look into this and get back to you soon. In the meantime, feel free to reach out if you have any other questions.\n\nCheers!`,
  //     formal: `Dear Sender,\n\nThank you for your correspondence. I have received your email and acknowledge its contents.\n\nI will review the matter thoroughly and provide you with a comprehensive response at my earliest convenience.\n\nYours sincerely,`,
  //     professional: `Hello,\n\nThank you for your email. I have reviewed your message and understand the points you've raised.\n\nI will ensure this receives appropriate attention and will respond with further details shortly.\n\nBest regards,`,
  //     friendly: `Hi!\n\nIt's great to hear from you! Thanks so much for your email.\n\nI really appreciate you reaching out. I'll take a look at everything you mentioned and circle back with you soon.\n\nLooking forward to connecting!\n\nWarm regards,`,
  //     apologetic: `Dear Sender,\n\nThank you for bringing this to my attention. I sincerely apologize for any inconvenience this may have caused.\n\nI take full responsibility and am working to resolve this matter immediately. Please know that your concerns are my top priority.\n\nI will follow up shortly with a resolution.\n\nWith sincere apologies,`,
  //   };

  //   const selectedTone = tone || 'professional';
  //   setGeneratedReply(replies[selectedTone]);
  //   setIsLoading(false);
  // };


  const handleGenerateReply = async () => {
  setIsLoading(true);
  setGeneratedReply('');

  try {
    const response = await fetch('http://localhost:8080/api/email/generate', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        emailContent: emailContent,
        tone: tone || 'professional',
      }),
    });


    if (!response.ok) {
      throw new Error('Failed to generate reply');
    }

    const data = await response.text();
    setGeneratedReply(data);
  } catch (error) {
    console.error(error);
    setGeneratedReply('❌ Error: Unable to generate reply. Please try again later.');
  } finally {
    setIsLoading(false);
  }
};


  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-3">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-3">
            Email Reply Generator
          </h1>
          <p className="text-gray-600 text-lg">
            Generate professional email responses in seconds
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 mb-2">
          <div className="mb-6">
            <label
              htmlFor="email-content"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Original Email Content
            </label>
            <textarea
              id="email-content"
              rows={8}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200 resize-none text-gray-900 placeholder-gray-400"
              placeholder="Paste the email you received here..."
              value={emailContent}
              onChange={(e) => setEmailContent(e.target.value)}
            />
          </div>

          <div className="mb-6">
            <label
              htmlFor="tone-select"
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              Tone (Optional)
            </label>
            <select
              id="tone-select"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all duration-200 text-gray-900 bg-white cursor-pointer"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
            >
              {toneOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleGenerateReply}
            disabled={!emailContent.trim() || isLoading}
            className="w-full bg-gradient-to-r from-teal-600 to-emerald-600 text-white font-semibold py-4 px-6 rounded-xl shadow-lg hover:from-teal-700 hover:to-emerald-700 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 text-lg"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating Reply...
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Generate Reply
              </>
            )}
          </button>
        </div>

        {generatedReply && (
          <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-8 animate-fadeIn">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-gray-900">Generated Reply</h2>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-teal-100 text-teal-800">
                {tone || 'professional'}
              </span>
            </div>
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-6 border-2 border-gray-200">
              <pre className="whitespace-pre-wrap font-sans text-gray-800 leading-relaxed">
                {generatedReply}
              </pre>
            </div>
            <button
              onClick={() => {
                navigator.clipboard.writeText(generatedReply);
                alert('Reply copied to clipboard!');
              }}
              className="mt-4 w-full sm:w-auto px-6 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition-colors duration-200 font-medium"
            >
              Copy to Clipboard
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out;
        }
      `}</style>
    </div>
  );
};

export default EmailReplyGenerator;
