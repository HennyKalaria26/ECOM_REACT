import React from "react";
import { NavLink } from "react-router-dom";
import styled from "styled-components";
import Nav from "./Nav";

const Header = () => {
  return (
    <MainHeader>
      <NavLink to="/" className="logo-link">
        <LogoBox>
          <LogoText>Anand</LogoText>
          <LogoSubtext>Store</LogoSubtext>
        </LogoBox>
      </NavLink>
      <Nav />
    </MainHeader>
  );
};

const MainHeader = styled.header`
  padding: 0 4.8rem;
  height: 10rem;
  background-color: ${({ theme }) => theme.colors.bg};
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;

  .logo-link {
    text-decoration: none;
  }
`;

const LogoBox = styled.div`
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  padding: 0.8rem 1.2rem;
  border: 2px solid ${({ theme }) => theme.colors.btn};
  border-radius: 0.8rem;
  background: linear-gradient(135deg, #fff 0%, #f3f7ff 100%);
  box-shadow: 0 0.4rem 1rem rgba(0, 0, 0, 0.08);
`;

const LogoText = styled.span`
  font-size: 1.8rem;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.btn};
  letter-spacing: 0.12rem;
  text-transform: uppercase;
`;

const LogoSubtext = styled.span`
  font-size: 1.2rem;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.black};
  letter-spacing: 0.2rem;
  text-transform: uppercase;
`;

export default Header;