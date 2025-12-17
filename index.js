
const redux =require ("redux")
const createStore = redux.createStore

const BUY_CAKE="BUY_CAKE"

function buycake(){

   return{
      type:BUY_CAKE
   }
}

const initialState ={
   numofCakes:10
}

const reducer =(state= initialState,action)=>{
   switch(action.type){
      case BUY_CAKE: return{
         ...state,
         numofCakes:state.numofCakes-1 
      }
   }
}

const store =createStore(reducer)
console.log("initial State",store.getState());
const unsubscribe =store.subscribe(()=>console.log("updated state",store.getState()));
store.dispatch(buycake())
store.dispatch(buycake())
store.dispatch(buycake())
store.dispatch(buycake())
store.dispatch(buycake())
store.dispatch(buycake())



