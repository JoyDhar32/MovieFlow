<footer className="bg-gray-900 text-gray-400 py-8 mt-12">
  <div className="wrapper px-6 flex flex-col md:flex-row justify-between items-center gap-4">
    <p className="text-sm">
      © {new Date().getFullYear()} MovieFinder. Built with TMDb API & Appwrite.
    </p>

    <div className="flex gap-6 text-sm">
      <a
        href="https://www.themoviedb.org/documentation/api"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-white transition"
      >
        TMDb Docs
      </a>
      <a
        href="https://appwrite.io/docs"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-white transition"
      >
        Appwrite Docs
      </a>
      <a
        href="https://github.com"
        target="_blank"
        rel="noopener noreferrer"
        className="hover:text-white transition"
      >
        GitHub
      </a>
    </div>
  </div>
</footer>;
