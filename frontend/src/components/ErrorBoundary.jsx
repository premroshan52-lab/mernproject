import {Component} from 'react';
class ErrorBoundary extends Component {
    state = { hasError: false };

    static getDerivedStateFromError() {
        return { hasError: true };
    }   
    
    componentDidCatch(error) {
        console.error(error);
    }
    render() {
        if (this.state.hasError) {
            return (
                <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
                    <p className="text-lg text-gray-600">Something went wrong.</p>
                </div>
            );
        }
        return this.props.children;
    }
}
export default ErrorBoundary;