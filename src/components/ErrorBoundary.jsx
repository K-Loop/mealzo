import { Component } from 'react';
import { BRAND_ASSETS } from '../data/assets';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#101211] text-[#F6F1E8] flex flex-col items-center justify-center px-6 text-center">
          <img
            src={BRAND_ASSETS.emblemTransparent}
            alt="Mealzo Emblem"
            className="w-24 h-24 object-contain mb-6 opacity-90"
          />
          <p className="text-xs tracking-[0.28em] uppercase text-[#C8A45D] mb-3">
            MEALZO FOODS &amp; BEVERAGES
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl text-[#F6F1E8] mb-4">
            We encountered an unexpected pause.
          </h1>
          <p className="text-sm text-[#F6F1E8]/70 max-w-md mb-8">
            Please refresh the page to restore the experience, or reach our coordination desk at{' '}
            <a href="mailto:info@mealzofnb.com" className="text-[#E8D6AB] underline underline-offset-4">
              info@mealzofnb.com
            </a>.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-7 py-3 rounded-full border border-[#C8A45D] text-[#E8D6AB] text-xs tracking-[0.2em] uppercase hover:bg-[#C8A45D] hover:text-[#101211] transition-colors cursor-pointer"
          >
            Reload Experience
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
