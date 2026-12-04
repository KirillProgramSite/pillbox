import { Link } from 'react-router-dom';
import logo from '../../../public/icon.png';

import {
  StyledHeader,
  HeaderContainer,
  Navigation,
  StyledLink,
} from './Header.styled';

const Header = () => {
  return (
    <StyledHeader>
      <HeaderContainer>
        <Link to="/">
          <img src={logo} width="44" alt="Pillio" />
        </Link>

        <Navigation>
          <StyledLink to="/" end>Главная</StyledLink>
          <StyledLink to="/pillbox">Моя аптечка</StyledLink>
          <StyledLink to="/schedule">Расписание</StyledLink>
          <StyledLink to="/history">История</StyledLink>
        </Navigation>
      </HeaderContainer>
    </StyledHeader>
  );
};

export default Header;