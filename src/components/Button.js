import styled from "styled-components";

const Button = styled.button`
  background-color: #6c63ff;
  color: white;
  border: none;
  padding: 15px 25px;
  border-radius: 10px;
  font-size: 18px;
  cursor: pointer;
  transition: 0.3s;

  &:hover {
    background-color: #7144db;
    transform: scale(1.05);
  }
`;

export default Button;