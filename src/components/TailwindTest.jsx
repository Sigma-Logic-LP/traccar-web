const TailwindTest = () => {
  return (
    <div className="fixed bottom-4 right-4 z-50">
      <div className="bg-linear-to-r from-blue-500 to-purple-600 text-white p-6 rounded-2xl shadow-2xl">
        <h3 className="text-xl font-bold mb-2">✨ Tailwind is Working!</h3>
        <p className="text-sm opacity-90">Your custom component is ready</p>

        <div className="mt-4 flex gap-2">
          <span className="bg-white/20 px-3 py-1 rounded-full text-xs">#test</span>
          <span className="bg-white/20 px-3 py-1 rounded-full text-xs">#tailwind</span>
        </div>
      </div>
    </div>
  );
};

export default TailwindTest;
