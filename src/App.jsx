

import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [emailContent, setEmailContent] = useState('');
  const [tone, setTone] = useState('');
  const [generatedReply, setGeneratedReply] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await axios.post(
        'https://email-writer-backend-1-tgxw.onrender.com/api/email/generate',
        {
          emailContent,
          tone,
        }
      );

      setGeneratedReply(
        typeof response.data === 'string'
          ? response.data
          : JSON.stringify(response.data)
      );
    } catch (error) {
      setError('Failed to generate email reply. Please try again.');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4 " >
      <div className="mx-auto max-w-3xl rounded-xl bg-white p-6 shadow-lg sm:p-8">

        <h1 className="mb-6 text-3xl font-bold text-gray-800 sm:text-4xl">
          Email Reply Generator
        </h1>

        <div  className=" mx-3">

          <textarea
            rows={6}
            placeholder="Original Email Content"
            value={emailContent}
            onChange={(e) => setEmailContent(e.target.value)}
            className="mb-4 w-full resize-y rounded-lg border border-gray-300 p-3 text-gray-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          />

          <div className="mb-4">
            <label
              htmlFor="tone"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Tone (Optional)
            </label>

            <select
              id="tone"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            >
              <option value="">None</option>
              <option value="professional">Professional</option>
              <option value="casual">Casual</option>
              <option value="friendly">Friendly</option>
            </select>
          </div>

          <button
            onClick={handleSubmit}
            disabled={!emailContent || loading}
            className="flex w-full items-center justify-center rounded-lg bg-blue-600 px-4 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300"
          >
            {loading ? (
              <>
                <span className="mr-3 h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                Generating...
              </>
            ) : (
              'Generate Reply'
            )}
          </button>
        </div>

        {error && (
          <p className="mb-2 mt-4 rounded-lg bg-red-50 p-3 text-red-600">
            {error}
          </p>
        )}

        {generatedReply && (
          <div className="mt-6">
            <h2 className="mb-3 text-xl font-semibold text-gray-800">
              Generated Reply:
            </h2>

            <textarea
              rows={6}
              value={generatedReply}
              readOnly
              className="w-full rounded-lg border border-gray-300 bg-gray-50 p-3 text-gray-800 outline-none"
            />

            <button
              className="mt-3 rounded-lg border border-blue-600 px-5 py-2 font-medium text-blue-600 transition hover:bg-blue-50"
              onClick={() =>
                navigator.clipboard.writeText(generatedReply)
              }
            >
              Copy To Clipboard
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;
