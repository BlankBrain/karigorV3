// import parse from "html-react-parser";

import type { ReactNode } from 'react'

import type { LayoutClassNames } from './components/layout'
import Layout from './components/layout'

export interface KarigorTemplateProps {
  heading: string
  subtitle?: string
  content: ReactNode
  classNames?: LayoutClassNames
  action?: string
  url?: string
  baseUrl?: string
  preview?: string
}

export const KarigorTemplate = ({
  heading,
  subtitle = undefined,
  content = '',
  classNames,
  action,
  url,
  baseUrl,
  preview,
}: KarigorTemplateProps) => {
  return (
    <Layout
      heading={heading}
      subTitle={subtitle}
      preview={preview}
      classNames={classNames}
      action={action}
      url={url}
      baseUrl={baseUrl}
    >
      {content}
    </Layout>
  )
}

// Keep backward compatibility
export const AcmeTemplate = KarigorTemplate
export type AcmeTemplateProps = KarigorTemplateProps

export default KarigorTemplate
