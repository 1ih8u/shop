import React, { useContext, useState, useEffect, useCallback } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import { FaArrowUp } from 'react-icons/fa';

const PageWrapper = styled.div`
  width: 100%;
  background-color: #F6EBBF;
  min-height: calc(100vh - 100px);
  padding: 2rem 0;
`;

const CartContainer = styled.div`
  width: 70%;
  margin: 0 auto;

  @media (max-width: 768px) {
    width: 95%;
  }
`;

const CartTitle = styled.h1`
  font-family: 'WADIK', sans-serif;
  font-size: 2.5rem;
  color: #EE5806;
  margin-bottom: 2rem;
  text-transform: uppercase;
  position: relative;
  padding-bottom: 0.5rem;
  
  &:after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 5px;
    background-color: #131C3F;
    border-radius: 999px;
  }

  @media (max-width: 768px) {
    font-size: 2rem;
    text-align: center;
  }
`;

const CartEmpty = styled.div`
  padding: 2rem;
  text-align: center;
  border-radius: 10px;
  background-color: white;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  
  p {
    font-family: 'WADIK', sans-serif;
    font-size: 1.2rem;
    color: #131C3F;
    margin-bottom: 1rem;
  }
  
  a {
    display: inline-block;
    padding: 0.75rem 1.5rem;
    background-color: #EE5806;
    color: white;
    text-decoration: none;
    border-radius: 999px;
    font-family: 'WADIK', sans-serif;
    transition: all 0.2s ease;
    
    &:hover {
      background-color: #ff6a1a;
      transform: translateY(-2px);
      box-shadow: 0 10px 20px rgba(238, 88, 6, 0.3);
    }
  }
`;

const CartItems = styled.div`
  margin-bottom: 2rem;
`;

const CartItem = styled.div`
  display: flex;
  align-items: center;
  padding: 1rem;
  gap: 1.5rem;
  background-color: #F6EBBF;
  margin-bottom: 0;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    padding: 1rem;
    text-align: center;
  }
`;

const ItemSeparator = styled.div`
  height: 2px;
  background-color: #131C3F;
  opacity: 0.1;
  margin: 0.5rem 0;
`;

const CartItemImage = styled.img`
  width: 70px;
  height: 70px;
  object-fit: cover;
  background-color: #E3B91E;
  border-radius: 0;

  @media (max-width: 768px) {
    width: 80px;
    height: 80px;
  }
`;

const CartItemInfo = styled.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;

  @media (max-width: 768px) {
    align-items: center;
  }
`;

const CartItemName = styled.div`
  color: #131C3F;
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  font-family: 'WADIK', sans-serif;
  text-transform: uppercase;
`;

const CartItemDescription = styled.p`
  display: none;
`;

const QuantitySelector = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
`;

const QuantityButton = styled.button`
  background-color: transparent;
  border: none;
  width: 24px;
  height: 24px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  font-size: 1.2rem;
  color: #131C3F;
  font-weight: bold;
  transition: all 0.2s ease;

  &:hover {
    color: #EE5806;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const QuantityDisplay = styled.span`
  font-size: 1rem;
  min-width: 20px;
  text-align: center;
  color: #131C3F;
  font-family: 'WADIK', sans-serif;
  font-weight: bold;
`;

const CartItemPrice = styled.div`
  font-size: 1rem;
  font-weight: 600;
  color: #131C3F;
  min-width: 60px;
  text-align: right;
  font-family: 'WADIK', sans-serif;

  @media (max-width: 768px) {
    min-width: auto;
    text-align: center;
    margin-top: 0.5rem;
  }
`;

const CartActions = styled.div`
  display: flex;
  justify-content: flex-end;
  margin-top: 2rem;

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

const CheckoutButton = styled.button`
  background-color: #EE5806;
  color: white;
  border: none;
  padding: 0.75rem 2rem;
  border-radius: 999px;
  cursor: pointer;
  font-size: 1rem;
  font-family: 'WADIK', sans-serif;
  text-transform: uppercase;
  font-weight: 600;
  letter-spacing: 0.5px;
  transition: all 0.2s ease;
  
  &:hover {
    background-color: #ff6a1a;
    transform: translateY(-2px);
    box-shadow: 0 10px 20px rgba(238, 88, 6, 0.3);
  }
  
  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }

  @media (max-width: 768px) {
    width: 100%;
    padding: 1rem;
  }
`;

const ScrollToTopButton = styled.button`
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  background-color: #131C3F;
  color: white;
  border: none;
  border-radius: 50%;
  width: 50px;
  height: 50px;
  font-size: 1.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 1000;
  opacity: ${props => props.show ? 1 : 0};
  visibility: ${props => props.show ? 'visible' : 'hidden'};
  transition: all 0.3s ease;
  box-shadow: 0 4px 10px rgba(19, 28, 63, 0.3);

  &:hover {
    background-color: #EE5806;
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(19, 28, 63, 0.4);
  }
`;

const CartPage = () => {
  const { cartItems, updateQuantity } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [showScroll, setShowScroll] = useState(false);

  const checkScrollTop = useCallback(() => {
    if (!showScroll && window.pageYOffset > 400){
      setShowScroll(true);
    } else if (showScroll && window.pageYOffset <= 400){
      setShowScroll(false);
    }
  }, [showScroll]);

  const scrollTop = () => {
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  useEffect(() => {
    window.addEventListener('scroll', checkScrollTop);
    return () => {
      window.removeEventListener('scroll', checkScrollTop);
    };
  }, [checkScrollTop]);

  const handleQuantityChange = (id, quantity) => {
    updateQuantity(id, quantity);
  };

  const handleCheckout = () => {
    if (!user) {
      navigate('/login?redirect=cart');
      return;
    }
    navigate('/checkout');
  };
  
  const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  return (
    <PageWrapper>
      <CartContainer>
        <CartTitle>Корзина</CartTitle>
        
        {cartItems.length === 0 ? (
          <CartEmpty>
            <p>Ваша корзина пуста</p>
            <Link to="/">Вернуться к покупкам</Link>
          </CartEmpty>
        ) : (
          <>
            <CartItems>
              {cartItems.map((item, index) => {
                const imageUrl = item.image && item.image.startsWith('/uploads')
                ? `${apiUrl}${item.image}`
                : item.image;

                return (
                <React.Fragment key={item.product}>
                  <CartItem>
                    <CartItemImage src={imageUrl} alt={item.name} />
                    <CartItemInfo>
                        <CartItemName>{item.name}</CartItemName>
                        <CartItemDescription>{item.description}</CartItemDescription>
                    </CartItemInfo>

                    <QuantitySelector>
                      <QuantityButton 
                        onClick={() => handleQuantityChange(item.product, item.quantity - 1)}
                      >
                        -
                      </QuantityButton>
                      <QuantityDisplay>{item.quantity}</QuantityDisplay>
                      <QuantityButton 
                        onClick={() => handleQuantityChange(item.product, item.quantity + 1)}
                        disabled={item.quantity >= item.countInStock}
                      >
                        +
                      </QuantityButton>
                    </QuantitySelector>
                    
                    <CartItemPrice>{item.price} ₽</CartItemPrice>

                  </CartItem>
                  {index < cartItems.length - 1 && <ItemSeparator />}
                </React.Fragment>
              )})}
            </CartItems>
            
            <CartActions>
              <CheckoutButton onClick={handleCheckout}>
                Оформить заказ
              </CheckoutButton>
            </CartActions>
          </>
        )}
        <ScrollToTopButton onClick={scrollTop} show={showScroll}>
          <FaArrowUp />
        </ScrollToTopButton>
      </CartContainer>
    </PageWrapper>
  );
};

export default CartPage; 