import styled from "styled-components";
import { Link } from "react-router-dom";
import { MenuOutlined } from "@ant-design/icons";

export const HeaderSection = styled("header")`
  padding: 1rem 0.5rem;
  border-bottom: 1px solid #f1f5f9;
  background: #ffffff;

  .ant-row-space-between {
    align-items: center;
    text-align: center;
  }
`;

export const LogoContainer = styled(Link)`
  display: flex;
  align-items: center;
`;

export const LogoImage = styled("img")`
  height: 40px;
  width: auto;
  display: block;

  @media only screen and (max-width: 414px) {
    height: 32px;
  }
`;

export const NavLink = styled("div")`
  display: inline-block;
  text-align: center;
`;

export const CustomNavLink = styled("div")`
  width: 203px;
  display: inline-block;

  @media only screen and (max-width: 411px) {
    width: 150px;
  }

  @media only screen and (max-width: 320px) {
    width: 118px;
  }
`;

export const Burger = styled("div")`
  @media only screen and (max-width: 960px) {
    display: block;
  }

  display: none;

  svg {
    fill: #0f172a;
  }
`;

export const NotHidden = styled("div")`
  @media only screen and (max-width: 960px) {
    display: none;
  }
`;

export const Menu = styled("h5")`
  font-size: 1.4rem;
  font-weight: 700;
  color: #0f172a;
  text-align: left;
`;

export const CustomNavLinkSmall = styled(NavLink)`
  font-size: 1rem;
  font-weight: 500;
  color: #1e293b;
  transition: color 0.2s ease-in;
  margin: 0.5rem 1.25rem;

  @media only screen and (max-width: 960px) {
    margin: 1rem 1.5rem;
    text-align: left;
  }
`;

export const Label = styled("span")`
  font-weight: 600;
  color: #0f172a;
  text-align: right;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

export const Outline = styled(MenuOutlined)`
  font-size: 22px;
  color: #0f172a;
`;

export const Span = styled("span")`
  cursor: pointer;
  transition: all 0.25s ease-in-out;

  &:hover,
  &:active,
  &:focus {
    color: #ff751f;
    text-underline-position: under;
    text-decoration: #ff751f underline;
  }
`;
