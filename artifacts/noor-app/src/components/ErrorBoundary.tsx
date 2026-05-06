import { Component, ReactNode } from "react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            textAlign: "center",
            padding: "60px",
            fontFamily: "Cairo, sans-serif",
            direction: "rtl",
          }}
        >
          <div style={{ fontSize: "64px" }}>😕</div>
          <h2 style={{ color: "#3D3D3D", marginBottom: "24px" }}>حدث خطأ ما</h2>
          <button
            onClick={() => {
              this.setState({ hasError: false });
              window.location.href = "/";
            }}
            style={{
              padding: "12px 32px",
              fontSize: "18px",
              borderRadius: "12px",
              background: "#A8D8EA",
              border: "none",
              cursor: "pointer",
              fontFamily: "Cairo, sans-serif",
            }}
          >
            العودة للقائمة الرئيسية
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
