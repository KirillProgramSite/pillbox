import styled from 'styled-components';
import { NavLink } from 'react-router-dom';

export const StyledHeader = styled.header`
  background: var(--color-primary);
  color: white;
`;

export const HeaderContainer = styled.div`
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 12px 24px;

  display: flex;
  align-items: center;
  justify-content: space-between;
`;

export const Navigation = styled.nav`
  display: flex;
  align-items: center;
  gap: 8px;
`;

export const StyledLink = styled(NavLink)`
  padding: 10px 14px;
  border-radius: 8px;

  color: white;
  text-decoration: none;
  font-family: var(--font-family);

  transition: background 0.2s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.15);
  }

  &.active {
    background: rgba(255, 255, 255, 0.2);
  }
`;