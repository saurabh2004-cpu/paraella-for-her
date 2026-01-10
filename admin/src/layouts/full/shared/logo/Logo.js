import config from 'src/context/config';
import { CustomizerContext } from 'src/context/CustomizerContext';
import { Link } from 'react-router';
import LogoDark from 'src/assets/images/logos/light-logo2.png';
import LogoLight from 'src/assets/images/logos/light-logo2.png';
import { ReactComponent as LogoDarkRTL } from 'src/assets/images/logos/dark-rtl-logo.svg';
import { ReactComponent as LogoLightRTL } from 'src/assets/images/logos/light-logo-rtl.svg';
import { styled } from '@mui/material';
import { useContext } from 'react';

const Logo = () => {
  const { isCollapse, isSidebarHover, activeDir, activeMode } = useContext(CustomizerContext);

  const TopbarHeight = config.topbarHeight;

  const isMini = isCollapse === 'mini-sidebar' && !isSidebarHover;

  const LinkStyled = styled(Link)(() => ({
    minHeight: TopbarHeight,
    width: isMini ? '60px' : '160px',
    padding: '12px 8px',
    margin: '0 auto',
    overflow: 'visible',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s ease',
  }));

  if (activeDir === 'ltr') {
    return (
      <LinkStyled to="/">
        <img
          src={activeMode === 'dark' ? LogoLight : LogoDark}
          alt="Para Ella Logo"
          style={{
            maxHeight: isMini ? 36 : 80,
            width: 'auto',
            objectFit: 'contain',
            display: 'block',
            transition: 'all 0.3s ease',
          }}
        />
      </LinkStyled>
    );
  }

  return (
    <LinkStyled to="/">{activeMode === 'dark' ? <LogoDarkRTL /> : <LogoLightRTL />}</LinkStyled>
  );
};

export default Logo;

// import config from 'src/context/config';
// import { CustomizerContext } from 'src/context/CustomizerContext';
// import { Link } from 'react-router';
// import { ReactComponent as LogoDark } from 'src/assets/images/logos/dark-logo.svg';
// import { ReactComponent as LogoDarkRTL } from 'src/assets/images/logos/dark-rtl-logo.svg';
// import { ReactComponent as LogoLight } from 'src/assets/images/logos/light-logo.svg';
// import { ReactComponent as LogoLightRTL } from 'src/assets/images/logos/light-logo-rtl.svg';
// import { styled } from '@mui/material';
// import { useContext } from 'react'

// const Logo = () => {
//   const { isCollapse, isSidebarHover, activeDir, activeMode } = useContext(CustomizerContext);
//   const TopbarHeight = config.topbarHeight;

//   const LinkStyled = styled(Link)(() => ({
//     height: TopbarHeight,
//     width: isCollapse == "mini-sidebar" && !isSidebarHover ? '40px' : '180px',
//     overflow: 'hidden',
//     display: 'block',
//   }));

//   if (activeDir === 'ltr') {
//     return (
//       <LinkStyled to="/" style={{
//         display: 'flex',
//         alignItems: 'center',
//       }}>
//         {activeMode === 'dark' ? (
//           <LogoLight />
//         ) : (
//           <LogoDark />
//         )}
//       </LinkStyled>
//     );
//   }
//   return (
//     <LinkStyled to="/" style={{
//       display: 'flex',
//       alignItems: 'center',
//     }}>
//       {activeMode === 'dark' ? (
//         <LogoDarkRTL />
//       ) : (
//         <LogoLightRTL />
//       )}
//     </LinkStyled>
//   );
// };

// export default Logo;
