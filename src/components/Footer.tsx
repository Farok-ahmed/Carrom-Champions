const Footer = () => {
  return (
    <>
      <footer className="bg-gray-800 text-white mt-16 py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <i className="fas fa-chess-board text-2xl text-purple-400"></i>
            <h3 className="text-xl font-bold">Carrom Champions League</h3>
          </div>
          <p className="text-gray-400 mb-4">
            Compete. Win. Dominate the Board.
          </p>
          <div className="flex justify-center space-x-6">
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <i className="fab fa-facebook text-2xl"></i>
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <i className="fab fa-twitter text-2xl"></i>
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <i className="fab fa-instagram text-2xl"></i>
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <i className="fab fa-youtube text-2xl"></i>
            </a>
          </div>
          <p className="text-gray-500 text-sm mt-6">
            © 2025 Carrom Champions. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
};

export default Footer;
