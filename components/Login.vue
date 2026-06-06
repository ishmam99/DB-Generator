<template>
  <section class="dark:bg-gray-900 overflow-y-auto">
    <div
      class="flex flex-col items-center justify-center px-1 sm:px-6 py-1 sm:py-8 mx-auto md:h-screen lg:py-0"
    >
      <div>
    
        <div
          v-if="SignUp"
          class="p-6 space-y-4 md:space-y-6 sm:p-8 border-2 rounded-md border-green-200"
        >
          <h1
            class="text-lg sm:text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white flex"
          >
            Account created Successfully
            <CheckCircle2Icon class="text-green-500 w-14 h-14" />
          </h1>
          <p class="text-blue-400">
            please follow the confirmation email to complete the signup process
          </p>
        </div>
        <div v-else class="p-6 space-y-4 md:space-y-6 sm:p-8">
          <div v-if="isForgot">
            <div v-if="isForgotSend">
              <h1
                class="text-xl font-bold leading-tight tracking-tight text-gray-900 md:text-2xl dark:text-white"
              >
                {{ forgotText }}
              </h1>
              <p class="py-3 px-2">
                An email with recovery link has been sent to your email address.
                Please follow the link to update your password
              </p>
              <p class="text-sm font-light text-gray-500 dark:text-gray-400">
                Already have an account?
                <button
                  @click="isForgot = !isForgot"
                  class="font-medium text-primary-600 hover:underline dark:text-primary-500"
                >
                  Sign In
                </button>
              </p>
            </div>
            <div v-else>
              <h1
                class="text-xl font-semibold leading-tight tracking-tight text-gray-900 md:text-2xl"
              >
                Forgot Password!
                <p class="text-sm text-muted-foreground">
                  Enter your email to receive a password recovery link
                </p>
              </h1>

              <form
                @submit.prevent="() => forgot()"
                class="space-y-4 md:space-y-6"
                action="#"
              >
                <div>
                  <label
                    for="email"
                    class="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                    >Your email</label
                  >
                  <input
                    type="email"
                    v-model="emailForgot"
                    name="email"
                    id="email"
                    class="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                    placeholder="name@company.com"
                    required=""
                  />
                </div>
                <Button v-if="!isSignUp" type="submit" class="w-full">
                  <Loader2 v-if="loggedIn" class="mr-2 h-4 w-4 animate-spin" />
                  Continue
                </Button>
                <p class="text-sm font-light text-gray-500 dark:text-gray-400">
                  Already have an account?
                  <button
                    @click="isForgot = !isForgot"
                    class="font-medium text-primary-600 hover:underline dark:text-primary-500"
                  >
                    Sign In
                  </button>
                </p>
              </form>
            </div>
          </div>
          <div v-else>
            <h1 v-if="!isSignUp" class="text-2xl font-semibold tracking-tight">
              Get started with your email 

              <p v-if="showError" class="text-red-500 font-semibold text-sm">
                {{ errorMessage }}
              </p>
              <!-- <p v-else class="text-sm text-muted-foreground">
                Enter your email to continue
              </p> -->
            </h1>
            <h1
              v-else
              class="text-xl font-semibold leading-tight tracking-tight md:text-2xl dark:text-white"
            >
              Create New Account
              <p v-if="showError" class="text-red-500 font-semibold text-sm">
                {{ errorMessage }}
              </p>
              <p v-else class="text-sm text-muted-foreground">
                Enter your email below to create your account
              </p>
            </h1>

            <div
             
              class="mt-3 space-y-3 text-gray-900 dark:text-white"
             
            >
              <div>
                <label
                  for="email"
                  class="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >Your email</label
                >
                <input
                  type="email"
                  v-model="email"
                  :disabled="emailDis"
                  name="email"
                  id="email"
                  @click="showError = false"
                  class="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  :class="showError ? 'border-red-500' : ''"
                  placeholder="name@company.com"
                  required=""
                />
              </div>
              <div v-if="isSignUp">
                <label
                  for="first_name"
                  class="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >First Name</label
                >
                <input
                  type="text"
                  v-model="first_name"
                  name="first_name"
                  id="first_name"
                  class="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  placeholder="first name"
                  required=""
                />
                <label
                  for="last_name"
                  class="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >Last Name</label
                >
                <input
                  type="text"
                  v-model="last_name"
                  name="last_name"
                  id="last_name"
                  class="bg-gray-50 border border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  placeholder="last name"
                  required=""
                />
              </div>
            
              <div v-if="needPass">
               
                <input
                  @click="showError = false"
                  type="password"
                  v-model="password"
                  name="password"
                  id="password"
                  placeholder="••••••••"
                  class="bg-gray-50 border  border-gray-300 text-gray-900 sm:text-sm rounded-lg focus:ring-primary-600 focus:border-primary-600 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"
                  :class="showError ? 'border-red-500' : ''"
                  required=""
                />
              </div>
               <label
                  v-if="showOTP"
                  class="block mb-2 text-sm font-medium text-gray-900 dark:text-white"
                  >OTP
                  
                  <br>
                  <p class="text-xs text-gray-400 font-normal">We have sent an OTP to your email . Please check the email and provide the given OTP to continue</p></label
                >
              
              <div v-if="showOTP" class="flex justify-center items-center space-x-2">
                
                
                  <input
                    v-for="(digit, index) in 6"
                    :key="index"
                    class="otp-input w-12 h-12 border-2 border-gray-300 text-center text-lg rounded-md focus:outline-none focus:border-blue-500"
                    v-model="otpDigits[index]"
                    @input="handleInput(index)"
                    @keydown="handleBackspace($event, index)"
                    maxlength="1"
                    :autofocus="index === 0"
                    type="text"
                  />
                </div>

              <Button type="button" v-if="!emailDis" @click="checkEmail"  class="w-full">
                <Loader2 v-if="loggedIn2" class="mr-2 h-4 w-4 animate-spin" />
               Continue
              </Button>
              <Button :disabled="loggedIn" v-if="!isSignUp && emailDis" class="w-full" @click="login()">
                <Loader2 v-if="loggedIn" class="mr-2 h-4 w-4 animate-spin" />
                Submit
              </Button>

              <Button :disabled="loggedIn" class="w-full" v-else-if="isSignUp" type="button" @click="signUp()">
                <Loader2 v-if="loggedIn" class="mr-2 h-4 w-4 animate-spin" />
                Sign Up with Email
              </Button>
              <div class="relative">
                <div class="absolute inset-0 flex items-center">
                  <span class="w-full border-t" />
                </div>
                <div v-if="!showOTP" class="relative flex justify-center text-xs uppercase">
                  <span class="bg-background px-2 text-muted-foreground">
                    Or continue with
                  </span>
                </div>
              </div>
              <Button
               v-if="!showOTP"
                variant="outline"
                type="button"
                class="w-full"
                @click="signInWithOAuth()"
                :disabled="loggedInO"
              >
                <Loader2 v-if="loggedInO" class="mr-2 h-4 w-4 animate-spin" />
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" class="mr-2 h-4 w-4" fill="rgba(64,126,240,1)"><path d="M3.06364 7.50914C4.70909 4.24092 8.09084 2 12 2C14.6954 2 16.959 2.99095 18.6909 4.60455L15.8227 7.47274C14.7864 6.48185 13.4681 5.97727 12 5.97727C9.39542 5.97727 7.19084 7.73637 6.40455 10.1C6.2045 10.7 6.09086 11.3409 6.09086 12C6.09086 12.6591 6.2045 13.3 6.40455 13.9C7.19084 16.2636 9.39542 18.0227 12 18.0227C13.3454 18.0227 14.4909 17.6682 15.3864 17.0682C16.4454 16.3591 17.15 15.3 17.3818 14.05H12V10.1818H21.4181C21.5364 10.8363 21.6 11.5182 21.6 12.2273C21.6 15.2727 20.5091 17.8363 18.6181 19.5773C16.9636 21.1046 14.7 22 12 22C8.09084 22 4.70909 19.7591 3.06364 16.4909C2.38638 15.1409 2 13.6136 2 12C2 10.3864 2.38638 8.85911 3.06364 7.50914Z"></path></svg>
               
                Google
              </Button>
              <!-- <div class="flex items-center justify-between">
                <div class="flex items-start"></div>
                <p
                  @click="isForgot = !isForgot"
                  class="text-sm font-medium text-gray-600 hover:underline dark:text-primary-500"
                >
                  Forgot password?
                </p>
              </div> -->
              <!-- <p
                v-if="!isSignUp"
                class="text-sm font-light text-gray-500 dark:text-gray-400"
              >
                Don’t have an account yet?
                <button
                  @click="isSignUp = !isSignUp"
                  class="font-medium text-primary-600 hover:underline dark:text-primary-500"
                >
                  Sign up
                </button>
              </p>
              <p
                v-else
                class="text-sm font-light text-gray-500 dark:text-gray-400"
              >
                Already have an account?
                <button
                  @click="isSignUp = !isSignUp"
                  class="font-medium text-primary-600 hover:underline dark:text-primary-500"
                >
                  Sign In
                </button>
              </p> -->
              <p class="px-1 text-center text-sm text-muted-foreground">
                By clicking continue, you agree to our
                <nuxt-link
                  to="/terms"
                  class="underline underline-offset-4 hover:text-primary"
                >
                  Terms of Service
                </nuxt-link>
                and
                <a
                  href="/privacy"
                  class="underline underline-offset-4 hover:text-primary"
                >
                  Privacy Policy
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
// import { GoogleLogoIcon } from '@radix-icons/vue'
import { CheckCircle2Icon, Loader2 } from 'lucide-vue-next'
 const config = useRuntimeConfig()
const showError = ref(false)
const errorMessage = ref('')
const email = ref('')
const emailForgot = ref('')
// const phone = ref('')
const first_name = ref('')
const last_name = ref('')
const password = ref('password')
const isSignUp = ref(false)
const showOTP = ref(false)
const emailDis = ref(false)
const SignUp = ref(false)
const loggedIn = ref(false)
const loggedInO = ref(false)
const loggedIn2 = ref(false)
const isForgot = ref(false)
const isForgotSend = ref(false)
const needPass = ref(false)
const forgotText = ref('')
const client = useSupabaseClient()
const route = useRoute()
const account = useUserStore()
const otpDigits = ref([]);
const handleInput = (index) => {
  if (index < 6 - 1) {
    const nextInput = document.querySelectorAll('.otp-input')[index + 1];
    nextInput.focus();
  }
}

// Handle backspace for user convenience
const handleBackspace = (event, index) =>{
  if (event.key === "Backspace" && index > 0 && !otpDigits.value[index]) {
    const previousInput = document.querySelectorAll('.otp-input')[index - 1];
    previousInput.focus();
  }
}
const fullOTP = computed(() => otpDigits.value.join(''))
const checkEmail = async () => {
  //  try {
   loggedIn2.value = true
     const check = await $fetch('/api/admin/checkEmail', {
       method: 'post',
       body: {email: email.value }
     })
     if(email.value == 'admin@mail.com')
     {
       needPass.value = true
         isSignUp.value = false
     }
 else if (check)
  {
    const { data, error } = await client.auth.signInWithOtp({
      email: email.value,
      options: {
        // set this to false if you do not want the user to be automatically signed up
        shouldCreateUser: false,
      },
    })
    showOTP.value = true
     isSignUp.value = false
  }
  else isSignUp.value = true
 
  emailDis.value = true
}
const signUp = async () => {
  loggedIn.value = true
  try {
    const data = await client.auth.signUp({
      email: email.value,
      password: password.value,
      options: {
        data: {
          first_name: first_name.value,
          last_name: last_name.value,
        },
      },
    })
    if(data.data.user)
    {
     SignUp.value = true
    } else 
    {
       errorMessage.value = data
    showError.value = true
    
    }
    
  } catch (error) {
    errorMessage.value = error
    showError.value = true
    // console.log(error)
  }
   
  
  loggedIn.value = false
}
async function getAccount() {
  try {
    return await $fetch(`/api/users/${user.value.id}`)
  } catch (error) {
    console.error('Error fetching user data:', error)
    return null
  }
}

const login = async () => {
  loggedIn.value = true
// await supabase.auth.verifyOtp({
//   email,
//   token: '123456',
//   type: 'email',
  // })
  if (email.value == 'admin@mail.com') {
    const { data, error } = await client.auth.signInWithPassword({
      email: email.value,
      password: password.value,
    })
  }
  else {
    const { data, error } = await client.auth.verifyOtp({
      email: email.value,
      token: fullOTP.value,
      type: 'email'
    })
  }
  if (error) {
    errorMessage.value = error.message
    showError.value = true
      console.log(error)
  }
  if (data.user) {
   
    // if (route.fullPath != '/login') navigateTo(route.fullPath)
  }

  loggedIn.value = false
}
const signInWithOAuth = async () => {
  loggedInO.value = true
  const { user, error } = await client.auth.signInWithOAuth({
    provider: 'google',
  })

  loggedInO.value = false
}
const forgot = async () => {
  loggedIn.value = true
 
  const { data ,error} = await client.auth.resetPasswordForEmail(
    emailForgot.value,
    {
      redirectTo: config.public.appDomain+'profile/password'
    }
  )
 
  if (data) {
    forgotText.value = 'Password Recovery Request Sent Successfully.'
    isForgotSend.value = true
  }
  else if (error) {
    isForgotSend.value = true
    forgotText.value = error.message
  }
  loggedIn.value = false
}

const user = useSupabaseUser()

watchEffect(() => {
  if (user.value && user.value.role == 'authenticated') {
    navigateTo('/home')
  } else if (user.value && user.value.role == 'admin') {
    navigateTo('/dashboard')
  }
})
</script>

<style lang="scss" scoped>
.otp-input {
  @apply w-12 h-12 border-2 border-gray-300 text-center text-lg rounded-md focus:outline-none focus:border-blue-500;
}
</style>
