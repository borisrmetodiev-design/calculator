#include <iostream>

extern "C" double divide(double a, double b) {
    if (b == 0) {
        std::cerr << "Error: Division by zero" << std::endl;
        return 0;
    }
    return a / b;
}

int main() {
    double x, y;
    std::cin >> x >> y;
    std::cout << divide(x, y) << std::endl;
    return 0;
}