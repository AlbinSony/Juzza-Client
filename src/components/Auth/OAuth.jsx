import React from 'react'
import { AiFillGoogleCircle } from 'react-icons/ai';
import { getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth'
import { app } from '../../firebase';
import Axios from '../../api/Axios';
import { toast } from 'react-toastify';
import { setUser } from '../../redux/slices/AuthSlicer';
import { setAccessToken, setRefreshToken } from '../../redux/slices/TokenReducer';
import { useDispatch } from 'react-redux';
import { googleAuthRoute } from '../../utils/TheEndPoints';
import { useNavigate } from 'react-router-dom';

const OAuth = () => {
    const auth = getAuth(app)
    const dispatch = useDispatch()
    const navigate = useNavigate()

    const handleGoogleClick = async () => {
        const provider = new GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' })
        try {
            let resultsFromGoogle;

            try {
                resultsFromGoogle = await signInWithPopup(auth, provider)

            } catch (error) {
                console.log(error)
            }

            if (!resultsFromGoogle) {
                return
            }

            console.log({ resultsFromGoogle })

            const userData = {
                name: resultsFromGoogle?.user?.displayName,
                email: resultsFromGoogle?.user?.email,
                photoUrl: resultsFromGoogle?.user?.photoURL,
                phoneNumber: resultsFromGoogle?.user?.phoneNumber,
            }

            const response = await Axios.post(googleAuthRoute, userData)

            if (response.status === 200) {
                console.log("res ok")
                toast.success(response?.data?.userInfo?.email && "Authenticated");
                dispatch(setUser(response.data?.userInfo));
                dispatch(setAccessToken(response.data?.accessToken));
                dispatch(setRefreshToken(response.data?.refreshToken));
                navigate("/profile")
            }

        } catch (error) {
            console.log(error)
            toast.error(`Something went wrong!`);

        }
    }

    return (
        <div className="signin-area mb-3.5">
            <div className="flex justify-center">
                <button
                    type="button"
                    onClick={handleGoogleClick}
                    className="black-btn mb-6 text-sm text-white w-full h-[50px] font-semibold flex justify-center bg-purple items-center"
                >
                    <AiFillGoogleCircle size={26} className='mr-2' />
                    Continue with Google
                </button>
            </div>
        </div>
    )
}

export default OAuth