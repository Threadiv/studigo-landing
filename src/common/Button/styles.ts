import styled from "styled-components";

export const StyledButton = styled("button")<{ color?: string }>`
  background: ${(p) => p.color || "#2910DC"};
  color: ${(p) => (p.color ? "#2910DC" : "#ffffff")};
  font-family: "Inter", -apple-system, BlinkMacSystemFont, sans-serif;
  font-size: 1rem;
  font-weight: 600;
  width: 100%;
  border: 1px solid ${(p) => (p.color ? "#CBD5E1" : "#2910DC")};
  border-radius: 6px;
  padding: 13px 0;
  cursor: pointer;
  margin-top: 0.625rem;
  max-width: 190px;
  transition: all 0.25s ease-in-out;
  box-shadow: 0 12px 24px rgba(41, 16, 220, 0.16);

  &:hover,
  &:active,
  &:focus {
    color: #ffffff;
    border: 1px solid #ff751f;
    background-color: #ff751f;
    box-shadow: 0 12px 24px rgba(255, 117, 31, 0.24);
  }
`;
