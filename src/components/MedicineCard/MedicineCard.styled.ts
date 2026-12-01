import styled from "styled-components";

export const MedicineCardWrapper = styled.div`
  background: var(--color-surface);
  padding: 20px;
  border-radius: 12px;
  border: 1px solid var(--color-border);
  margin-bottom: 16px;
`;

export const MedicineHeader = styled.div`
  /* display: flex;
  justify-content: space-between;
  align-items: center; */
  gap: 12px;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--color-border);
`;

export const MedicineName = styled.h2`
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text);
`;

export const MedicineDetails = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-top: 16px;
`;

export const MedicineInfo = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;

  span {
    color: var(--color-secondary);
  }

  strong {
    color: var(--color-text);
    font-weight: 600;
  }
`;

export const MedicineButton = styled.button`

`