import { createSlice } from '@reduxjs/toolkit';

// 1. 초기 상태는 비어있는 배열로 시작합니다.
const initialState = {
    items: [],
    status: 'idle', // 데이터 로딩 상태를 관리하기 위함
    error: null,
};

const productSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        // 상품을 추가하는 리듀서
        addProduct: (state, action) => {
            const newProduct = action.payload;

            // 2. 가격은 가공하지 않고 원본 숫자 그대로 저장합니다.
            //    화면에 보여줄 때 포맷팅하는 것이 가장 좋습니다.
            //    ID는 실제 DB에 추가된 후 부여되므로, 여기서는 임시 ID를 사용하거나
            //    백엔드 응답으로 받은 ID를 사용하는 것이 좋습니다.
            //    unshift를 사용해 새 상품이 목록의 맨 위에 추가되도록 합니다.
            state.items.unshift(newProduct);
        },
        // 기존 상품 목록을 API에서 받아온 데이터로 교체하는 리듀서
        setProducts: (state, action) => {
            state.items = action.payload;
        },
    },
});

export const { addProduct, setProducts } = productSlice.actions;
export default productSlice.reducer;
