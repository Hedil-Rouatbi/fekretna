import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { hideToast } from '../redux/uiSlice';

export default function Toast() {
  const { message, visible } = useSelector((state) => state.ui);
  const dispatch = useDispatch();

  // le message disparait tout seul apres 3 secondes
  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => dispatch(hideToast()), 3000);
    return () => clearTimeout(timer);
  }, [visible, message, dispatch]);

  return (
    <div role="status">
      {visible && <div className="toast">{message}</div>}
    </div>
  );
}
