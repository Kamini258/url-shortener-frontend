import { useState } from "react";
import {
  Check,
  Copy,
  ExternalLink,
  Link2,
  LoaderCircle,
  Plus,
} from "lucide-react";
import toast from "react-hot-toast";
import api from "../../api/axios";

function CreateShortUrl() {
  const [originalUrl, setOriginalUrl] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [createdUrl, setCreatedUrl] = useState(null);
  const [copied, setCopied] = useState(false);

  const validateForm = () => {
    const value = originalUrl.trim();

    if (!value) {
      setError("Original URL is required.");
      return false;
    }

    try {
      const url = new URL(value);

      if (!["http:", "https:"].includes(url.protocol)) {
        setError("URL must start with http:// or https://");
        return false;
      }
    } catch {
      setError("Please enter a valid URL.");
      return false;
    }

    setError("");
    return true;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    setCreatedUrl(null);
    setCopied(false);

    try {
      const response = await api.post("/short-urls", {
        original_url: originalUrl.trim(),
      });

      setCreatedUrl(response.data.data);
      setOriginalUrl("");

      toast.success(
        response.data.message || "Short URL created successfully.",
      );
    } catch (error) {
      if (error.response?.status === 422) {
        setError(
          error.response?.data?.errors?.original_url?.[0] ||
            "Please enter a valid URL.",
        );
      } else {
        toast.error(
          error.response?.data?.message ||
            "Unable to create short URL.",
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(createdUrl.short_url);
      setCopied(true);
      toast.success("Short URL copied.");

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      toast.error("Unable to copy URL.");
    }
  };

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-7">
        <h1 className="text-2xl font-bold text-slate-900">
          Create Short URL
        </h1>

        <p className="mt-1 text-sm text-slate-500">
          Convert a long URL into a short, shareable link.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
        <div className="mb-7 flex items-center gap-4 border-b border-slate-100 pb-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Link2 className="h-6 w-6" />
          </div>

          <div>
            <h2 className="font-semibold text-slate-900">
              Shorten your link
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Enter the complete destination URL below.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <label
            htmlFor="original_url"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Original URL
          </label>

          <div className="relative">
            <Link2 className="absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />

            <input
              id="original_url"
              type="url"
              value={originalUrl}
              onChange={(event) => {
                setOriginalUrl(event.target.value);

                if (error) {
                  setError("");
                }
              }}
              placeholder="https://example.com/your-long-url"
              className={`w-full rounded-xl border bg-slate-50 py-3.5 pl-11 pr-4 text-sm text-slate-900 outline-none transition focus:bg-white focus:ring-4 ${
                error
                  ? "border-red-400 focus:border-red-500 focus:ring-red-100"
                  : "border-slate-200 focus:border-indigo-500 focus:ring-indigo-100"
              }`}
            />
          </div>

          {error && (
            <p className="mt-1.5 text-xs font-medium text-red-500">
              {error}
            </p>
          )}

          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="flex min-w-42 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {loading ? (
                <>
                  <LoaderCircle className="h-5 w-5 animate-spin" />
                  Creating...
                </>
              ) : (
                <>
                  <Plus className="h-5 w-5" />
                  Create Short URL
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      {createdUrl && (
        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-600">
              <Check className="h-5 w-5" />
            </div>

            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-slate-900">
                Short URL created
              </h3>

              <p
                className="mt-1 truncate text-sm text-slate-500"
                title={createdUrl.original_url}
              >
                {createdUrl.original_url}
              </p>

              <div className="mt-4 flex flex-col gap-3 rounded-xl bg-white p-3 sm:flex-row sm:items-center">
                <span className="min-w-0 flex-1 truncate text-sm font-semibold text-indigo-600">
                  {createdUrl.short_url}
                </span>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
                  >
                    {copied ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                    {copied ? "Copied" : "Copy"}
                  </button>

                  <a
                    href={createdUrl.short_url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-indigo-700"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CreateShortUrl;