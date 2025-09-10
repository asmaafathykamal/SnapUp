import React from 'react';
import "./Header.scss";
import Navbar from "../Navbar/Navbar";

const Header = () => {
  return (
    <header className='header text-white'>
      <div className='container'>
        <div className='header-cnt'>
          {/* حذفنا الجزء الخاص باللينكات العلوية */}
          <div className='header-cnt-bottom'>
            <Navbar />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
