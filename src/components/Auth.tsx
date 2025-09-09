import { useState, useEffect } from "react";

import { Authenticator } from "@aws-amplify/ui-react";
import '@aws-amplify/ui-react/styles.css'
import { fetchUserAttributes } from "aws-amplify/auth";

export function Auth() {
    return <div>
        <Authenticator signUpAttributes={[
            'nickname',
            'birthdate'
        ]}>
            {({signOut, user}) => (
                <main>
                    <UserDetails />
                    <button onClick={signOut}> Sign out</button>
                </main>
            )
            }
        </Authenticator>
    </div>
}

function UserDetails(){
    const [nickName, setNickName] = useState<string>()

    useEffect(() => {
        async function getUserData() {
            const userData = await fetchUserAttributes()
            setNickName(userData.nickname)
        }
        getUserData()
    }, [])

    return (
        <div>
            <h1>Bem vindo {nickName}</h1>
        </div>
    )
}