import 'axios'

declare module 'axios' {
  export interface AxiosRequestConfig {
    /** Skip the global loading overlay for this request */
    skipLoading?: boolean
  }
}
